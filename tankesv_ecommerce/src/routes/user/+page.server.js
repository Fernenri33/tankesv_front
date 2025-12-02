// src/routes/user/+page.server.js
import { redirect } from '@sveltejs/kit';
import { createApiClient } from '$lib/api/apiClient.js';

export async function load(event) {
	const user = event.locals.user;

	if (!user) {
		throw redirect(303, '/login');
	}

	const api = createApiClient(event);

	// Ejemplo: datos extra del backend usando el token
	const profileRes = await api.get('/me'); // ya tienes este endpoint
	// const ordersRes  = await api.get('/orders'); // si lo implementas

	return {
		user: profileRes.content, // tu API devuelve { success, content: { ... } }
		// orders: ordersRes.data ?? []
	};
}
