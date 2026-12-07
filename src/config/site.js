// تنظیمات نمایشی قابل ویرایش از پنل مدیر (فقط همین مرورگر)
export const siteContact = {email:'',phone:'',instagram:'',address:''};
export function getSiteContact(){try{return {...siteContact,...JSON.parse(localStorage.getItem('kalano-admin-contact-v10')||'{}')}}catch{return siteContact}}
export function saveSiteContact(data){localStorage.setItem('kalano-admin-contact-v10',JSON.stringify(data));window.dispatchEvent(new Event('kalano-data-updated'))}
