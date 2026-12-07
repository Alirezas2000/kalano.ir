import holidays from '../data/iran-holidays.json';

const holidaySet = new Set(Object.values(holidays).flat());
export const isIranNonWorkingDay = date => date.getDay() === 5 || holidaySet.has(toISODate(date));
export function toISODate(date) {
  const y = date.getFullYear(), m = String(date.getMonth()+1).padStart(2,'0'), d = String(date.getDate()).padStart(2,'0');
  return `${y}-${m}-${d}`;
}
export function getDeliveryDates(now = new Date()) {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const last = new Date(start); last.setDate(last.getDate()+7);
  let workingDays = 0;
  const dates = [];
  for (let cursor = new Date(start); cursor <= last; cursor.setDate(cursor.getDate()+1)) {
    if (cursor > start && !isIranNonWorkingDay(cursor)) workingDays++;
    if (workingDays >= 4 && !isIranNonWorkingDay(cursor)) dates.push(toISODate(cursor));
  }
  return dates;
}
export function formatDeliveryDate(iso, fa = true) {
  if (!iso) return '';
  const [y,m,d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(fa ? 'fa-IR' : 'en-US', {weekday:'long',year:'numeric',month:'long',day:'numeric'}).format(new Date(y,m-1,d));
}
export const POST_SHIPPING_FEE = 140000;
export const COURIER_SHIPPING_FEE = 60000;
export const COURIER_CITIES = ['تهران','مشهد','اصفهان'];
