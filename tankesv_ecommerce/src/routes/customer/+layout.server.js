// src/routes/customer/+layout.server.js
// import { redirect } from '@sveltejs/kit';
// import { createApiClient } from '$lib/api/apiClient';

// export const load = async (event) => {
// 	// Si el hook ya cargó el user, úsalo directo
// 	if (event.locals.user) {
// 		return {
// 			user: event.locals.user
// 		};
// 	}

// 	// Si por alguna razón no está en locals, llamamos /me
// 	const api = createApiClient(event);

// 	try {
// 		const json = await api.get('/me'); // PRIVATE_API_URL + '/me'

// 		if (json?.success && json?.content) {
// 			return {
// 				user: json.content
// 			};
// 		}
// 	} catch (err) {
// 		console.error('[CUSTOMER +layout.server] Error al cargar /me:', err);
// 	}

// 	// Si no hay usuario, sacamos al login (ajusta la ruta si tu login es otra)
// 	throw redirect(302, '/login');
// };
