// src/routes/customer/addresses/+page.server.js
import { createApiClient } from '$lib/api/apiClient';
import { error } from '@sveltejs/kit';

export const load = async (event) => {
	const api = createApiClient(event);

	try {
		// Llama a: GET /userAddresses (index del apiResource)
		const res = await api.get('/userAddresses');
		return {
			addressesResponse: res
		};
	} catch (err) {
		console.error('[CUSTOMER /addresses] Error cargando direcciones:', err);
		throw error(500, 'No se pudieron cargar las direcciones');
	}
};
