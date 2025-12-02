// src/routes/customer/+page.server.js
import { createApiClient } from '$lib/api/apiClient';
import { error } from '@sveltejs/kit';

export const load = async (event) => {
  const api = createApiClient(event);

  try {
    const [ordersRes, addressesRes, cartRes] = await Promise.all([
      api.get('/orders'),
      api.get('/userAddresses'),
      api.get('/cart')
    ]);

    // Si tu API maneja success/message, puedes validar aquí
    if (!ordersRes?.success) {
      console.warn('[CUSTOMER /] Error lógico en órdenes:', ordersRes?.message);
    }

    return {
      ordersResponse: ordersRes,
      addressesResponse: addressesRes,
      cartResponse: cartRes
    };
  } catch (err) {
    console.error('[CUSTOMER /] Error cargando dashboard:', err);
    throw error(500, 'No se pudo cargar tu panel de cliente');
  }
};
