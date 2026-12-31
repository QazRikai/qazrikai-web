// Safari plays a video only if the server answers Range requests with 206.
// Cloudflare Pages answers 200 with the whole file, so the requested part is cut out here.
export async function onRequestGet({ request, env }) {
  const file = await env.ASSETS.fetch(new Request(request.url));
  const headers = new Headers(file.headers);
  headers.set('Accept-Ranges', 'bytes');
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') || '');
  if (file.status !== 200 || !range || (!range[1] && !range[2])) {
    return new Response(file.body, { status: file.status, headers });
  }
  const data = await file.arrayBuffer(), size = data.byteLength;
  const start = range[1] ? +range[1] : Math.max(0, size - +range[2]);
  const end = range[1] && range[2] ? Math.min(+range[2], size - 1) : size - 1;
  if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  return new Response(data.slice(start, end + 1), { status: 206, headers });
}
