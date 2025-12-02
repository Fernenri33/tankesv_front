// src/lib/api/fetcher.js
import { PUBLIC_API_URL } from '$env/static/public';

/** @param {string} path @param {number} [page=1] */
export async function getPaginated(path, page = 1) {
const separator = path.includes('?') ? '&' : '?';
const url = `${PUBLIC_API_URL}${path}${separator}page=${page}`;
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} - ${url}`);
  const json = await res.json();
  return json;
}

/** GET simple (no paginado) */
export async function get(path) {
  const url = `${PUBLIC_API_URL}${path}`;
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} - ${url}`);
  return await res.json();
}

/** POST simple (JSON) */
export async function post(path, body = {}) {
  const res = await fetch(`${PUBLIC_API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body)
  });

  return res.json();
}

/** PUT simple (JSON) */
export async function put(path, body = {}) {
  const res = await fetch(`${PUBLIC_API_URL}${path}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body)
  });

  return res.json();
}

/** DELETE simple */
export async function del(path) {
  const res = await fetch(`${PUBLIC_API_URL}${path}`, {
    method: 'DELETE',
    headers: { Accept: 'application/json' }
  });

  // Si tu API devuelve JSON siempre:
  return res.json();
  // Si a veces devuelve 204 sin contenido, podrías hacer:
  // return res.status === 204 ? null : res.json();
}

/** GET con token explícito (útil en load de SvelteKit) */
export async function getWithAuth(path, token) {
  const url = `${PUBLIC_API_URL}${path}`;
  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`
    }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

// Para uso desde el cliente (necesitas un endpoint proxy)
export async function authenticatedFetch(path, options = {}) {
  return fetch(`/api/proxy${path}`, {
    ...options,
    credentials: 'include' // Importante para enviar cookies
  });
}
