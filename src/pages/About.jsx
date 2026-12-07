import {Link} from 'react-router-dom';
import {ShoppingBag,HeartHandshake,Smartphone,ArrowLeft,ArrowRight,Sparkles} from 'lucide-react';
import {useStore} from '../context/StoreContext';

export default function About(){
 const {lang}=useStore(),fa=lang==='fa';
 const items=fa?[['انتخاب راحت','محصولات را ببین، مقایسه کن و با چند کلیک انتخاب کن.'],['تجربه کاربری ساده','طراحی واکنش‌گرا برای موبایل و دسکتاپ.'],['همراه با سلیقه تو','محصولات موردعلاقه‌ات را در پروفایل نگه دار.']]:[['Easy discovery','Browse and compare products in a few clicks.'],['Simple experience','A responsive design for mobile and desktop.'],['Made for you','Keep your favorite products in your profile.']];
 const icons=[ShoppingBag,Smartphone,HeartHandshake];
 return <div className="container-main py-10 sm:py-16">
  <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#3520A0] via-[#5936E8] to-[#FF526A] px-6 py-16 text-white sm:px-12">
   <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold"><Sparkles size={17}/>{fa?'درباره کالانو':'About Kalano'}</span>
   <h1 className="mt-6 max-w-2xl text-3xl font-black leading-relaxed sm:text-5xl">{fa?'کالانو؛ یه دنیای نو از کالاها':'Kalano, a new world of products'}</h1>
   <p className="mt-5 max-w-xl text-sm leading-9 text-white/85 sm:text-base">{fa?'کالانو یک پروژه فروشگاه اینترنتی با تمرکز روی تجربه خرید ساده، طراحی مدرن و دسترسی راحت به محصولات است. این نسخه در حال توسعه است و امکانات خرید آن فعلاً آزمایشی هستند.':'Kalano is an online store project focused on simple shopping, modern design, and easy product discovery. This project is still in development and checkout features are demos.'}</p>
   <Link to="/shop" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-primary">{fa?'گشت‌وگذار در فروشگاه':'Explore the shop'}{fa?<ArrowLeft size={18}/>:<ArrowRight size={18}/>}</Link>
  </div>
  <div className="mt-10 grid gap-4 md:grid-cols-3">{items.map(([title,desc],i)=>{const Icon=icons[i];return <article key={title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/5"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary"><Icon size={27}/></span><h2 className="mt-5 text-lg font-black">{title}</h2><p className="mt-3 text-sm leading-8 text-slate-500 dark:text-slate-400">{desc}</p></article>})}</div>
  <div className="mt-10 rounded-3xl bg-slate-100 p-7 dark:bg-white/5 sm:p-10"><h2 className="text-2xl font-black">{fa?'سوالی داری؟':'Have a question?'}</h2><p className="mt-3 text-sm text-slate-500">{fa?'از طریق صفحه ارتباط با ما می‌تونی راه ارتباطی مناسب رو پیدا کنی.':'Visit the contact page to find a way to reach us.'}</p><Link to="/contact" className="mt-6 inline-flex rounded-xl bg-primary px-6 py-3 font-bold text-white">{fa?'ارتباط با ما':'Contact us'}</Link></div>
 </div>;
}
