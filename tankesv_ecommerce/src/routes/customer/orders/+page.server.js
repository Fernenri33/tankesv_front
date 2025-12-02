// src/routes/customer/orders/+page.server.js
import { createApiClient } from '$lib/api/apiClient';
import { error } from '@sveltejs/kit';

export const load = async (event) => {
  const api = createApiClient(event);

  try {
    const res = await api.get('/orders'); // Laravel: index

    // Si tu API siempre devuelve { success, message, content }, usamos eso:
    if (!res?.success) {
      throw new Error(res?.message || 'Error al obtener órdenes');
    }

    return {
      orders: res
    };
  } catch (err) {
    console.error('[CUSTOMER /orders] Error cargando órdenes:', err);
    throw error(500, 'No se pudieron cargar las órdenes');
  }
};
