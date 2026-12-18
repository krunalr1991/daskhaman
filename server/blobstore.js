// Persistence for the Vercel (serverless) deployment: the whole database lives in one private Blob object, uploads next to it.
import { get, put } from '@vercel/blob';
const read = async (name, useCache = true) => { const r = await get(name, { access: 'private', useCache }); if (!r || r.statusCode !== 200) return null; return { buf: Buffer.from(await new Response(r.stream).arrayBuffer()), etag: r.blob && r.blob.etag ? String(r.blob.etag).replace(/^W\//, '') : undefined }; };
// returns { data, etag } or null. Never served from cache, so every request sees the latest saved data.
export async function loadJson(name) { const r = await read(name, false); return r ? { data: JSON.parse(r.buf.toString('utf8')), etag: r.etag } : null; }
// ifMatch makes the write fail (BlobPreconditionFailedError) if somebody else saved in between, instead of silently overwriting.
export const saveJson = (name, obj, etag) => put(name, JSON.stringify(obj), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json', cacheControlMaxAge: 60, ...(etag ? { ifMatch: etag } : {}) });
export const saveFile = (name, buf, contentType) => put(name, buf, { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType });
export const loadFile = async (name) => { const r = await read(name); return r && r.buf; };
