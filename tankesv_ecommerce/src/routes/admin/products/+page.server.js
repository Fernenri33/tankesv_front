import { createApiClient } from '$lib/api/apiClient';
import { error, fail, redirect } from '@sveltejs/kit';

export const load = async (event) => {
  const api = createApiClient(event);
  const page = Number(event.url.searchParams.get('page') ?? '1');

  try {
    const res = await api.get(`/products?page=${page}`);

    console.log('[ADMIN /products] Respuesta API (listado):', res);

    // Respetamos el contrato de la API
    if (!res || res.success === false) {
      const msg = res?.message || 'Error al obtener productos';
      console.warn('[ADMIN /products] API success=false:', msg);
      throw new Error(msg);
    }

    const content = res.content ?? res;

    const products = content?.data ?? [];
    const pagination = {
      current_page: content?.current_page ?? 1,
      last_page: content?.last_page ?? 1,
      per_page: content?.per_page ?? products.length,
      total: content?.total ?? products.length
    };

    return {
      products,
      pagination
    };
  } catch (err) {
    console.error('[ADMIN /products] Error cargando productos:', err);
    throw error(500, 'No se pudieron cargar los productos');
  }
};

export const actions = {
  delete: async (event) => {
    const api = createApiClient(event);
    const formData = await event.request.formData();
    const id = formData.get('id');

    if (!id) {
      return fail(400, { message: 'ID de producto requerido' });
    }

    let res;
    try {
      res = await api.del(`/products/${id}`);

      console.log('[ADMIN /products] Respuesta API (delete):', res);

      // de nuevo, seguimos el contrato de la API
      if (!res || res.success === false) {
        console.warn('[ADMIN /products] Error lógico al eliminar:', res);
        return fail(400, {
          message: res?.message || 'Error al eliminar producto'
        });
      }
    } catch (err) {
      console.error('[ADMIN /products] Error delete (exception):', err);

      return fail(400, {
        message: err?.message || 'Error al eliminar producto'
      });
    }

    console.log('[ADMIN /products] Producto eliminado, redirigiendo a /admin/products');
    // redirect fuera del try para que no se trate como error
    throw redirect(303, '/admin/products');
  }
};
