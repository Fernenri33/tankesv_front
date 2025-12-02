// src/routes/customer/cart/+page.server.js
import { createApiClient } from '$lib/api/apiClient';
import { error } from '@sveltejs/kit';

export const load = async (event) => {
	const api = createApiClient(event);

	try {
		const res = await api.get('/cart'); // llama a tu endpoint Laravel
		//console.log(JSON.stringify(res, null, 2));

		// Aquí puedes adaptar según tu respuesta:
		// si tu API devuelve { success, message, data }:
		// return { cart: res.data };
		return {
			cart: res
		};
	} catch (err) {
		console.error('[CUSTOMER /cart] Error cargando carrito:', err);
		throw error(500, 'No se pudo cargar el carrito');
	}
};
