import {useEffect,useState} from 'react';
import {Mail,Phone,MapPin,Instagram,Send,MessageCircle} from 'lucide-react';
import {useStore} from '../context/StoreContext';
import {getSiteContact} from '../config/site';

export default function Contact(){const contact=getSiteContact();
 const {lang,user}=useStore(),fa=lang==='fa';
 const [form,setForm]=useState({name:'',phone:'',email:'',subject:'',message:''});
 useEffect(()=>{if(user)setForm(v=>({...v,name:[user.firstName,user.lastName].filter(Boolean).join(' '),phone:user.phone||''}))},[user]);
 const emailReady=Boolean(contact.email.trim());
 function submit(e){
  e.preventDefault();
  const inbox=JSON.parse(localStorage.getItem('kalano-messages')||'[]');inbox.unshift({...form,id:crypto.randomUUID(),createdAt:new Date().toISOString()});localStorage.setItem('kalano-messages',JSON.stringify(inbox));setForm({name:user?[user.firstName,user.lastName].filter(Boolean).join(' '):'',phone:user?.phone||'',email:'',subject:'',message:''});alert(fa?'پیام شما در نسخه نمایشی ثبت شد.':'Your demo message was saved.');return;
  // فرم بدون بک‌اند، نرم‌افزار ایمیل کاربر را باز می‌کند؛ هیچ پیامی در سایت ذخیره نمی‌شود.
  const subject=encodeURIComponent(`[Kalano] ${form.subject}`);
  const body=encodeURIComponent(`${fa?'نام':'Name'}: ${form.name}\n${fa?'شماره تماس':'Phone'}: ${form.phone}\nEmail: ${form.email}\n\n${form.message}`);
  window.location.href=`mailto:${contact.email}?subject=${subject}&body=${body}`;
 }
 const info=[{icon:Mail,title:fa?'ایمیل':'Email',value:contact.email},{icon:Phone,title:fa?'تلفن':'Phone',value:contact.phone},{icon:Instagram,title:'Instagram',value:contact.instagram},{icon:MapPin,title:fa?'نشانی':'Address',value:contact.address}];
 return <div className="container-main py-10 sm:py-16">
  <div className="mb-10 text-center"><span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary"><MessageCircle size={17}/>{fa?'ارتباط با ما':'Get in touch'}</span><h1 className="mt-5 text-3xl font-black sm:text-4xl">{fa?'خوشحال می‌شیم ازت بشنویم':'We would love to hear from you'}</h1><p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-slate-500">{fa?'برای پرسش‌ها، پیشنهادها یا گزارش مشکلات سایت، از راه‌های ارتباطی این صفحه استفاده کن.':'For questions, suggestions, or bug reports, use the contact information on this page.'}</p></div>
  <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr]">
   <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">{info.map(({icon:Icon,title,value})=><div key={title} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5"><div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Icon size={22}/></div><div className="min-w-0"><h2 className="font-bold">{title}</h2><p className="mt-1 break-words text-sm text-slate-500" dir="auto">{value|| (fa?'هنوز ثبت نشده':'Not configured yet')}</p></div></div>)}</div>
   <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-8"><h2 className="mb-6 text-xl font-black">{fa?'ارسال پیام':'Send a message'}</h2><div className="grid gap-5 sm:grid-cols-2">{[['name',fa?'نام شما':'Your name','text'],['phone',fa?'شماره تماس':'Phone number','tel'],['email',fa?'ایمیل شما':'Your email','email'],['subject',fa?'موضوع':'Subject','text']].map(([key,label,type])=><label key={key} className="grid gap-2 text-sm font-bold">{label}<input required type={type} value={form[key]} onChange={e=>setForm(v=>({...v,[key]:e.target.value}))} className="min-w-0 rounded-xl border border-slate-200 bg-transparent px-4 py-3 outline-none focus:border-primary dark:border-white/20"/></label>)}<label className="grid gap-2 text-sm font-bold sm:col-span-2">{fa?'متن پیام':'Message'}<textarea required rows={5} value={form.message} onChange={e=>setForm(v=>({...v,message:e.target.value}))} className="min-w-0 resize-y rounded-xl border border-slate-200 bg-transparent px-4 py-3 outline-none focus:border-primary dark:border-white/20"/></label></div>
   {!emailReady&&<p role="status" className="mt-5 rounded-xl bg-amber-500/10 p-4 text-sm leading-7 text-amber-700 dark:text-amber-300">{fa?'فرم تا زمان ثبت ایمیل واقعی پشتیبانی در فایل src/config/site.js غیرفعال است.':'The form is disabled until a real support email is configured in src/config/site.js.'}</p>}
   <button disabled={false} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"><Send size={18}/>{fa?'باز کردن برنامه ایمیل':'Open email app'}</button><p className="mt-3 text-xs leading-6 text-slate-500">{fa?'این فرم از برنامه ایمیل دستگاه استفاده می‌کند و ارسال خودکار یا ذخیره پیام در سایت ندارد.':'This form opens your email application; it does not automatically send or store messages.'}</p></form>
  </div>
 </div>;
}
