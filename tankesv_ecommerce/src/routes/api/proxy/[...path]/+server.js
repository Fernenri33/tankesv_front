// src/routes/api/proxy/[...path]/+server.js
import { PRIVATE_API_URL } from '$env/static/private';
import { json } from '@sveltejs/kit';

/**
 * Construye la URL final hacia tu API Laravel
 */
function buildTargetUrl(path, url) {
  // path ya es un string, no un array
  const search = url.searchParams.toString();
  const qs = search ? `?${search}` : '';
  return `${PRIVATE_API_URL}/${path}${qs}`;
}

/**
 * Forward genérico para cualquier método
 */
async function forward(event, method) {
  const { params, request, cookies, url } = event;
  const targetUrl = buildTargetUrl(params.path, url);

  const token = cookies.get('auth_token');

  const headers = new Headers(request.headers);
  headers.set('Accept', 'application/json');

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  } else {
    return json({ success: false, message: 'No autenticado' }, { status: 401 });
  }

  let body = undefined;
  if (method !== 'GET' && method !== 'HEAD') {
    body = await request.text();
  }

  const res = await fetch(targetUrl, {
    method,
    headers,
    body
  });

  const contentType = res.headers.get('content-type') ?? '';
  const status = res.status;

  if (contentType.includes('application/json')) {
    const data = await res.json();
    return json(data, { status });
  }

  const text = await res.text();
  return new Response(text, { status });
}

export const GET = (event) => forward(event, 'GET');
export const POST = (event) => forward(event, 'POST');
export const PUT = (event) => forward(event, 'PUT');
export const PATCH = (event) => forward(event, 'PATCH');
export const DELETE = (event) => forward(event, 'DELETE');