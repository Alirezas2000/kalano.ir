import {createContext,useContext,useEffect,useMemo,useState} from 'react';
import {getProductById,readProducts,saveProducts} from '../services/products';
import {updateDemoProfile,changeDemoPassword} from '../services/auth';
const StoreContext=createContext(null);
// داده‌های نمایشی در localStorage نگهداری می‌شوند. در نسخه واقعی این توابع به API منتقل خواهند شد.
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
export function StoreProvider({children}){
 const [user,setUser]=useState(()=>read('kalano-session',null));
 const login=userData=>{setUser(userData);localStorage.setItem('kalano-session',JSON.stringify(userData))};
 // پس از ویرایش، هم حساب آزمایشی و هم نشست فعال به‌روزرسانی می‌شوند.
 const updateProfile=fields=>{if(!user)throw Error('not-found');const updated=updateDemoProfile(user.id,fields);login(updated);return updated};
 // تغییر رمز صرفاً برای حساب نمایشی؛ احراز هویت واقعی باید سمت سرور باشد.
 const changePassword=fields=>{if(!user)throw Error('not-found');return changeDemoPassword(user.id,fields)};
 const logout=()=>{setUser(null);localStorage.removeItem('kalano-session');setCart([])};
 const [theme,setTheme]=useState(()=>read('kalano-theme','light'));
 const [lang,setLang]=useState(()=>read('kalano-lang','fa'));
 const [cart,setCart]=useState(()=>read('kalano-cart',[]));
 const [orders,setOrders]=useState(()=>read('kalano-orders',[]));
 const [favorites,setFavorites]=useState(()=>read('kalano-favorites',[]));
 const [addresses,setAddresses]=useState(()=>read('kalano-addresses',{}));
 useEffect(()=>{document.documentElement.classList.toggle('dark',theme==='dark');localStorage.setItem('kalano-theme',JSON.stringify(theme))},[theme]);
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';localStorage.setItem('kalano-lang',JSON.stringify(lang))},[lang]);
 useEffect(()=>localStorage.setItem('kalano-cart',JSON.stringify(cart)),[cart]);
 useEffect(()=>localStorage.setItem('kalano-orders',JSON.stringify(orders)),[orders]);
 useEffect(()=>localStorage.setItem('kalano-favorites',JSON.stringify(favorites)),[favorites]);
 useEffect(()=>localStorage.setItem('kalano-addresses',JSON.stringify(addresses)),[addresses]);
 // آدرس‌ها به شناسه کاربر وابسته‌اند تا حساب‌های آزمایشی با هم تداخل نداشته باشند.
 // هماهنگ‌سازی داده‌های نمایشی پس از تغییرات پنل مدیریت در همین تب
 useEffect(()=>{const sync=()=>{setOrders(read('kalano-orders',[]));setAddresses(read('kalano-addresses',{}));setFavorites(read('kalano-favorites',[]))};window.addEventListener('kalano-data-updated',sync);window.addEventListener('storage',sync);return()=>{window.removeEventListener('kalano-data-updated',sync);window.removeEventListener('storage',sync)}},[]);
 const myAddresses=user?(addresses[user.id]||[]):[];
 const saveAddress=address=>{if(!user)return;setAddresses(prev=>{const list=prev[user.id]||[];const id=address.id||`addr-${Date.now()}`;const next=address.id?list.map(a=>a.id===id?{...address,id}:a):[...list,{...address,id}];return {...prev,[user.id]:next.map((a,i)=>({...a,isDefault:address.isDefault?a.id===id:(next.some(x=>x.isDefault)?a.isDefault:i===0)}))}})};
 const deleteAddress=id=>{if(!user)return;setAddresses(prev=>{const next=(prev[user.id]||[]).filter(a=>a.id!==id);if(next.length&&!next.some(a=>a.isDefault))next[0]={...next[0],isDefault:true};return {...prev,[user.id]:next}})};
 const setDefaultAddress=id=>{if(user)setAddresses(prev=>({...prev,[user.id]:(prev[user.id]||[]).map(a=>({...a,isDefault:a.id===id}))}))};
 // لغو سفارش قبل از ارسال؛ موجودی دقیقاً یک‌بار به انبار برگردانده می‌شود.
 const cancelOrder=id=>{if(!user)return false;const current=read('kalano-orders',[]);const target=current.find(o=>o.id===id);if(!target||target.userId!==user.id||target.status!=='processing'||target.shippedAt||target.stockRestored)return false;if(target.stockDeducted){const products=readProducts();const restored=products.map(p=>{const item=target.items?.find(x=>String(x.id)===String(p.id));return item?{...p,stock:Number(p.stock||0)+Number(item.qty||0)}:p});saveProducts(restored)}const next=current.map(o=>o.id===id?{...o,status:'cancelled',cancelledAt:new Date().toISOString(),stockRestored:true}:o);localStorage.setItem('kalano-orders',JSON.stringify(next));setOrders(next);window.dispatchEvent(new Event('kalano-data-updated'));return true};
 // تعداد را محدود به موجودی می‌کنیم؛ این کنترل در بک‌اند هم باید تکرار شود.
 const setQuantity=async(id,qty)=>{const product=await getProductById(id);if(!product)return;setCart(old=>qty<=0?old.filter(x=>String(x.id)!==String(id)):old.some(x=>String(x.id)===String(id))?old.map(x=>String(x.id)===String(id)?{...x,qty:Math.min(Math.max(1,qty),product.stock)}:x):[...old,{id,qty:Math.min(Math.max(1,qty),product.stock)}])};
 const addToCart=(id,qty=1)=>setCart(old=>{const item=old.find(x=>String(x.id)===String(id));return item?old.map(x=>String(x.id)===String(id)?{...x,qty:x.qty+qty}:x):[...old,{id,qty}]});
 const removeFromCart=id=>setCart(old=>old.filter(x=>String(x.id)!==String(id)));
 const toggleFavorite=id=>setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
 // پس از ثبت سفارش، موجودی کالاها کم می‌شود تا لغو سفارش بتواند همان تعداد را برگرداند.
 const placeOrder=(order)=>{const currentProducts=readProducts();const nextProducts=currentProducts.map(p=>{const item=order.items?.find(x=>String(x.id)===String(p.id));if(!item)return p;const stock=Number(p.stock)||0,qty=Number(item.qty)||0;if(qty>stock)throw Error('insufficient-stock');return {...p,stock:stock-qty}});saveProducts(nextProducts);const currentOrders=read('kalano-orders',[]);const nextOrders=[{...order,stockDeducted:true,stockRestored:false},...currentOrders];localStorage.setItem('kalano-orders',JSON.stringify(nextOrders));setOrders(nextOrders);setCart([]);window.dispatchEvent(new Event('kalano-data-updated'))};
 const value=useMemo(()=>({user,login,logout,updateProfile,changePassword,theme,setTheme,lang,setLang,cart,orders,addToCart,setQuantity,removeFromCart,placeOrder,favorites,toggleFavorite,myAddresses,saveAddress,deleteAddress,setDefaultAddress,cancelOrder,cartCount:cart.reduce((s,x)=>s+x.qty,0)}),[user,theme,lang,cart,orders,favorites,addresses]);
 return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export const useStore=()=>useContext(StoreContext);
