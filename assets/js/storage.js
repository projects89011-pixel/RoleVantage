const db = await new Promise((resolve, reject) => { const r = indexedDB.open('RoleVantage', 1); r.onupgradeneeded = () => r.result.createObjectStore('records'); r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error) });
export function get(key) { return new Promise((resolve, reject) => { const r = db.transaction('records').objectStore('records').get(key); r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error) }) }
export function put(key, value) { return new Promise((resolve, reject) => { const t = db.transaction('records', 'readwrite'); t.objectStore('records').put(value, key); t.oncomplete = resolve; t.onerror = () => reject(t.error); t.onabort = () => reject(t.error) }) }
export const session = () => sessionStorage.getItem('rv-student');
const owner = session();
export async function read() { if (!owner) throw Error('Login required'); return await get('student:' + owner) || {} }
export async function save(s) { if (!owner || session() !== owner) throw Error('Login required'); return put('student:' + owner, s) }

export async function hash(s){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),b=>b.toString(16).padStart(2,'0')).join('')}
