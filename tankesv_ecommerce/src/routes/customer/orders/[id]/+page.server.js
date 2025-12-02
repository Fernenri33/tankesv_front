// src/routes/customer/orders/[id]/+page.server.js
import { createApiClient } from '$lib/api/apiClient';
import { error } from '@sveltejs/kit';

export const load = async (event) => {
  const { params } = event;
  const api = createApiClient(event);

  try {
    const res = await api.get(`/orders/${params.id}`); // Laravel: show

    // console.log(JSON.stringify(res, null, 2));

    if (!res?.success) {
      throw error(404, res?.message || 'Orden no encontrada');
    }

    return {
      order: res
    };
  } catch (err) {
    console.error('[CUSTOMER /orders/[id]] Error cargando orden:', err);
    throw error(500, 'No se pudo cargar la orden');
  }
};
