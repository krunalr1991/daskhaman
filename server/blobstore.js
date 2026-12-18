// Persistence for the Vercel (serverless) deployment: the whole database lives in one private Blob object, uploads next to it.
import { get, put } from '@vercel/blob';
const read = async (name) => { const r = await get(name, { access: 'private' }); if (!r || r.statusCode !== 200) return null; return Buffer.from(await new Response(r.stream).arrayBuffer()); };
export async function loadJson(name) { const b = await read(name); return b ? JSON.parse(b.toString('utf8')) : null; }
export const saveJson = (name, obj) => put(name, JSON.stringify(obj), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json', cacheControlMaxAge: 60 });
export const saveFile = (name, buf, contentType) => put(name, buf, { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType });
export const loadFile = read;
