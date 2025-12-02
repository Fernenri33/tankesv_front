// src/hooks.server.js
import { PRIVATE_API_URL } from '$env/static/private';
import { redirect } from '@sveltejs/kit';

export const handle = async ({ event, resolve }) => {
	// Reseteamos usuario en cada request
	event.locals.user = null;

	const token = event.cookies.get('auth_token');

	// 1) Si hay token, intentamos obtener el usuario desde /me
	if (token) {
		try {
			const res = await event.fetch(`${PRIVATE_API_URL}/me`, {
				headers: {
					Authorization: `Bearer ${token}`,
					Accept: 'application/json'
				}
			});

			if (res.ok) {
				const json = await res.json();

				if (json.success && json.content) {
					event.locals.user = {
						...json.content,
						rol: json.content.rol ?? null
					};
				}
			} else {
				event.locals.user = null;
			}
		} catch (e) {
			console.error('[HOOKS] Error llamando /me:', e);
			event.locals.user = null;
		}
	}

	const pathname = event.url.pathname;
	const user = event.locals.user;
	const role = user?.rol ?? null;

	// 2) Rutas solo para Admin
	if (pathname.startsWith('/admin')) {
		if (!user) {
			throw redirect(303, `/login?redirectTo=${encodeURIComponent(pathname)}`);
		}
		if (role !== 'Admin') {
			throw redirect(303, '/customer'); 
		}
	}

	// 3) Rutas solo para Customer
	if (pathname.startsWith('/customer')) {
		if (!user) {
			throw redirect(303, `/login?redirectTo=${encodeURIComponent(pathname)}`);
		}
		if (role !== 'Customer') {
			throw redirect(303, '/admin'); 
		}
	}

	// Rutas accesibles para cualquier usuario autenticado: /user
	if (pathname.startsWith('/user')) {
		if (!user) {
			throw redirect(303, `/login?redirectTo=${encodeURIComponent(pathname)}`);
		}
		// NO revisamos rol, ambos (Admin y Customer) pueden pasar
	}

	// 5) Dejar pasar el resto de rutas
	return resolve(event);
};
