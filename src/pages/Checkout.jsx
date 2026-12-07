import {useEffect,useMemo,useState} from 'react';
import {useNavigate,Link} from 'react-router-dom';
import {MapPin,ShieldCheck,Truck,Package,UserRound,Users,CalendarDays,AlertCircle} from 'lucide-react';
import AddressFields,{emptyAddress} from '../components/AddressFields';
import {useStore} from '../context/StoreContext';
import {getProducts} from '../services/products';
import {money,summarize} from '../services/pricing';
import {getDeliveryDates,formatDeliveryDate,POST_SHIPPING_FEE,COURIER_SHIPPING_FEE,COURIER_CITIES} from '../services/delivery';

export default function Checkout(){
 const {lang,cart,myAddresses,user}=useStore(),fa=lang==='fa',navigate=useNavigate();
 const [products,setProducts]=useState([]);
 const [recipientType,setRecipientType]=useState('self');
 const [form,setForm]=useState({...emptyAddress});
 const [shippingMethod,setShippingMethod]=useState('post');
 const [deliveryDate,setDeliveryDate]=useState('');
 const [addressWarning,setAddressWarning]=useState(false);
 const deliveryDates=useMemo(()=>getDeliveryDates(),[]);const addressSignature=JSON.stringify(myAddresses);
 useEffect(()=>{getProducts().then(setProducts)},[]);
 useEffect(()=>{
  if(recipientType==='self'){
   const selected=myAddresses.find(a=>a.isDefault)||myAddresses[0];
   if(selected){setForm({...emptyAddress,...selected});setAddressWarning(false)}
   else {setForm({...emptyAddress,fullName:[user?.firstName,user?.lastName].filter(Boolean).join(' '),phone:user?.phone||''});setAddressWarning(true)}
  }else{
   setForm({...emptyAddress});
   setAddressWarning(false);
  }
 },[recipientType,addressSignature,user?.id,user?.firstName,user?.lastName,user?.phone]);
 useEffect(()=>{if(deliveryDates.length&&!deliveryDates.includes(deliveryDate))setDeliveryDate(deliveryDates[0])},[deliveryDates,deliveryDate]);
 const items=cart.map(item=>({qty:item.qty,product:products.find(p=>String(p.id)===String(item.id))})).filter(x=>x.product);
 const summary=summarize(items);
 const isCourierCity=COURIER_CITIES.includes(String(form.city||'').trim().replace(/ي/g,'ی').replace(/ك/g,'ک'));
 const shippingFee=shippingMethod==='post'?POST_SHIPPING_FEE:COURIER_SHIPPING_FEE;
 const validShipping=shippingMethod==='post'||isCourierCity;
 const submit=e=>{
  e.preventDefault();
  if(items.length!==cart.length||!items.length||addressWarning||!deliveryDate||!validShipping)return;
  navigate('/payment',{state:{address:form,recipientType,shippingMethod,shippingFee,deliveryDate}});
 };
 const dateLabel=date=>formatDeliveryDate(date,fa);
 return <div className="container-main max-w-5xl py-10">
  <h1 className="mb-2 text-3xl font-black">{fa?'اطلاعات گیرنده و ارسال':'Recipient and delivery details'}</h1>
  <p className="mb-8 text-sm text-slate-500">{fa?'آماده‌سازی سفارش حداقل ۴ روز کاری زمان می‌برد. جمعه‌ها و تعطیلات رسمی در محاسبه لحاظ نمی‌شوند.':'Order preparation takes at least 4 working days. Fridays and official holidays are excluded.'}</p>
  {!cart.length?<Link className="text-primary" to="/cart">{fa?'ابتدا محصولی انتخاب کن':'Your cart is empty'}</Link>:<form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1fr_300px]">
   <div className="space-y-5">
    <section className="rounded-3xl border border-slate-200 p-6 dark:border-white/10">
     <div className="mb-5 flex items-center gap-2 font-black"><UserRound className="text-primary"/>{fa?'این سفارش برای چه کسی است؟':'Who is this order for?'}</div>
     <div className="grid grid-cols-2 gap-3">
      <button type="button" onClick={()=>setRecipientType('self')} className={`rounded-xl border p-4 text-sm font-bold ${recipientType==='self'?'border-primary bg-primary/10 text-primary':'border-slate-200 dark:border-white/10'}`}><UserRound className="mx-auto mb-2"/>{fa?'برای خودم':'Myself'}</button>
      <button type="button" onClick={()=>setRecipientType('other')} className={`rounded-xl border p-4 text-sm font-bold ${recipientType==='other'?'border-primary bg-primary/10 text-primary':'border-slate-200 dark:border-white/10'}`}><Users className="mx-auto mb-2"/>{fa?'برای شخص دیگر':'Someone else'}</button>
     </div>
     {recipientType==='self'&&addressWarning&&<div className="mt-5 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm leading-7 text-amber-800 dark:bg-amber-950/20 dark:text-amber-200"><div className="flex items-center gap-2 font-bold"><AlertCircle size={18}/>{fa?'هنوز آدرسی ثبت نکرده‌ای.':'You have not saved an address yet.'}</div><p className="mt-1">{fa?'برای ادامه ابتدا یک آدرس در حساب خود ثبت کن.':'Please add an address to your account before continuing.'}</p><Link to="/addresses" className="mt-3 inline-flex rounded-xl bg-primary px-4 py-2 font-bold text-white">{fa?'رفتن به ثبت آدرس':'Add an address'}</Link></div>}
     {recipientType==='self'&&myAddresses.length>0&&<label className="mt-5 grid gap-2 text-sm font-bold">{fa?'آدرس ذخیره‌شده':'Saved address'}<select value={form.id||''} onChange={e=>{const a=myAddresses.find(x=>x.id===e.target.value);if(a)setForm({...emptyAddress,...a})}} className="rounded-xl border bg-transparent p-3 dark:border-white/20">{myAddresses.map(a=><option key={a.id} value={a.id}>{a.title||a.city} — {a.city}</option>)}</select></label>}
     {recipientType==='other'&&<p className="mt-4 text-sm text-slate-500">{fa?'اطلاعات شخص گیرنده را وارد کن.':'Enter the recipient details below.'}</p>}
     {!addressWarning&&<div className="mt-5"><AddressFields value={form} onChange={setForm} fa={fa}/></div>}
    </section>
    <section className="rounded-3xl border border-slate-200 p-6 dark:border-white/10">
     <div className="mb-5 flex items-center gap-2 font-black"><Truck className="text-primary"/>{fa?'روش ارسال':'Shipping method'}</div>
     <div className="grid gap-3 sm:grid-cols-2">
      <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 ${shippingMethod==='post'?'border-primary bg-primary/5':'border-slate-200 dark:border-white/10'}`}><input type="radio" name="shipping" checked={shippingMethod==='post'} onChange={()=>setShippingMethod('post')}/><span><b>{fa?'پست':'Post'}</b><span className="mt-1 block text-sm text-slate-500">{fa?'هزینه ارسال: ۱۴۰٬۰۰۰ تومان':'Shipping: 140,000 Toman'}</span></span></label>
      <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 ${shippingMethod==='courier'?'border-primary bg-primary/5':'border-slate-200 dark:border-white/10'}`}><input type="radio" name="shipping" checked={shippingMethod==='courier'} onChange={()=>setShippingMethod('courier')}/><span><b>{fa?'پیک شهری':'City courier'}</b><span className="mt-1 block text-sm text-slate-500">{fa?'هزینه ارسال: ۶۰٬۰۰۰ تومان':'Shipping: 60,000 Toman'}</span></span></label>
     </div>
     {shippingMethod==='courier'&&!isCourierCity&&<p className="mt-4 rounded-xl bg-amber-500/10 p-3 text-sm leading-6 text-amber-700 dark:text-amber-300">{fa?'پیک فقط برای تهران، مشهد و اصفهان فعال است. شهر آدرس را اصلاح کن یا روش پست را انتخاب کن.':'Courier is only available in Tehran, Mashhad, and Isfahan. Update the city or choose Post.'}</p>}
    </section>
    <section className="rounded-3xl border border-slate-200 p-6 dark:border-white/10">
     <div className="mb-4 flex items-center gap-2 font-black"><CalendarDays className="text-primary"/>{fa?'تاریخ تحویل':'Delivery date'}</div>
     <p className="mb-4 text-sm leading-7 text-slate-500">{fa?'تاریخ‌های قابل انتخاب از ۴ روز کاری پس از ثبت سفارش تا حداکثر یک هفته آینده نمایش داده می‌شوند.':'Available dates are from 4 working days after ordering through the next 7 days.'}</p>
     {deliveryDates.length?<select required value={deliveryDate} onChange={e=>setDeliveryDate(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-transparent p-3 dark:border-white/20">{deliveryDates.map(d=><option key={d} value={d}>{dateLabel(d)}</option>)}</select>:<p className="rounded-xl bg-amber-500/10 p-4 text-sm">{fa?'به‌دلیل تعطیلات، در بازه یک هفته آینده تاریخ قابل انتخابی وجود ندارد.':'No delivery date is available in the next 7 days due to holidays.'}</p>}
    </section>
   </div>
   <aside className="h-fit rounded-3xl bg-slate-50 p-6 dark:bg-white/5"><ShieldCheck className="mb-3 text-primary"/><h2 className="font-black">{fa?'خلاصه پرداخت':'Payment summary'}</h2><p className="mt-4 text-sm">{money(summary.count,lang)} {fa?'کالا':'items'}</p><p className="mt-3 text-sm text-emerald-600">{fa?'تخفیف':'Discount'}: {money(summary.discount,lang)}</p><div className="mt-4 flex justify-between text-sm"><span>{fa?'هزینه ارسال':'Shipping fee'}</span><b>{money(shippingFee,lang)} {fa?'تومان':'Toman'}</b></div><p className="mt-4 text-xl font-black text-primary">{money(summary.total+shippingFee,lang)} {fa?'تومان':'Toman'}</p><button disabled={!items.length||items.length!==cart.length||addressWarning||!deliveryDate||!validShipping} className="mt-6 w-full rounded-xl bg-primary p-4 font-bold text-white disabled:opacity-50">{fa?'رفتن به پرداخت آزمایشی':'Continue to demo payment'}</button></aside>
  </form>}
 </div>;
}
