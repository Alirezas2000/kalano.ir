import defaults from '../data/products.json';
export const PRODUCT_KEY='kalano-admin-products-v10';
export function readProducts(){try{const x=JSON.parse(localStorage.getItem(PRODUCT_KEY));return Array.isArray(x)?x:defaults}catch{return defaults}}
export async function getProducts(){return readProducts()}
export async function getProductById(id){return readProducts().find(p=>String(p.id)===String(id))??null}
export function saveProducts(items){if(!Array.isArray(items)||items.some(p=>!p||!Number.isFinite(Number(p.price))||!String(p.titleFa||'').trim()))throw Error('invalid-products');localStorage.setItem(PRODUCT_KEY,JSON.stringify(items));window.dispatchEvent(new Event('kalano-data-updated'))}
