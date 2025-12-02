import { createApiClient } from '$lib/api/apiClient';
import { fail, redirect } from '@sveltejs/kit';

export const load = async () => {
  return {};
};

export const actions = {
  create: async (event) => {
    const api = createApiClient(event);
    const formData = await event.request.formData();

    const imageFile = formData.get('image_file');
    const imageUrlInput = (formData.get('imagen')?.toString() || '').trim();

    let imagen = imageUrlInput;

    // 1) Si no hay URL pero sí archivo, lo subimos
    if (!imagen && imageFile && imageFile instanceof File) {
      try {
        const uploadForm = new FormData();
        uploadForm.append('file', imageFile);

        // 👇 Ajusta esta URL a tu endpoint real de Laravel
        const uploadResponse = await event.fetch(
          `${event.locals.API_BASE_URL ?? 'https://tu-api.test'}/uploads/products`,
          {
            method: 'POST',
            body: uploadForm
          }
        );

        if (!uploadResponse.ok) {
          console.error(
            '[ADMIN /products/new] Respuesta no OK al subir imagen:',
            uploadResponse.status
          );
          throw new Error('Error HTTP al subir la imagen');
        }

        const uploadJson = await uploadResponse.json();
        console.log('[ADMIN /products/new] Respuesta upload imagen:', uploadJson);

        if (!uploadJson.success) {
          throw new Error(uploadJson.message || 'Error al subir la imagen');
        }

        // Asumimos que el backend devuelve la URL en uploadJson.url
        imagen = uploadJson.url;
      } catch (uploadErr) {
        console.error('[ADMIN /products/new] Error subiendo imagen:', uploadErr);

        return fail(400, {
          message: 'No se pudo subir la imagen',
          errors: { imagen: ['No se pudo subir la imagen'] },
          values: {
            name: formData.get('name')?.toString() || '',
            sku: formData.get('sku')?.toString() || '',
            description: formData.get('description')?.toString() || '',
            available_quantity: Number(formData.get('available_quantity') ?? 0),
            warehouse_quantity: Number(formData.get('warehouse_quantity') ?? 0),
            unit_id: Number(formData.get('unit_id') ?? 1),
            status: formData.get('status')?.toString() || 'active',
            unit_cost: formData.get('unit_cost')?.toString() || '',
            imagen: imageUrlInput // por si pegó una URL
          }
        });
      }
    }

    // 2) Validar que al final tengamos una imagen
    if (!imagen) {
      return fail(400, {
        message: 'Debes subir una imagen o proporcionar una URL',
        errors: { imagen: ['Debes subir una imagen o proporcionar una URL'] },
        values: {
          name: formData.get('name')?.toString() || '',
          sku: formData.get('sku')?.toString() || '',
          description: formData.get('description')?.toString() || '',
          available_quantity: Number(formData.get('available_quantity') ?? 0),
          warehouse_quantity: Number(formData.get('warehouse_quantity') ?? 0),
          unit_id: Number(formData.get('unit_id') ?? 1),
          status: formData.get('status')?.toString() || 'active',
          unit_cost: formData.get('unit_cost')?.toString() || '',
          imagen: ''
        }
      });
    }

    const payload = {
      name: formData.get('name')?.toString() || '',
      sku: formData.get('sku')?.toString() || '',
      description: formData.get('description')?.toString() || '',
      imagen, // 👈 ya sea URL pegada o subida al servidor

      available_quantity: Number(formData.get('available_quantity') ?? 0),
      warehouse_quantity: Number(formData.get('warehouse_quantity') ?? 0),
      unit_id: Number(formData.get('unit_id') ?? 1),

      status: formData.get('status')?.toString() || 'active',
      unit_cost: formData.get('unit_cost')
        ? Number(formData.get('unit_cost'))
        : null
    };

    console.log('[ADMIN /products/new] Payload enviado a /products:', payload);

    let res;
    try {
      res = await api.post('/products', payload);
      console.log('[ADMIN /products/new] Respuesta API /products:', res);

      if (!res || res.success === false) {
        return fail(400, {
          message: res?.message || 'Error al crear producto',
          values: payload
        });
      }
    } catch (err) {
      console.error('[ADMIN /products/new] Error create:', err);

      if (err?.status === 422 && err?.data?.errors) {
        return fail(400, {
          message: 'Hay errores de validación',
          errors: err.data.errors,
          values: payload
        });
      }

      return fail(400, {
        message: err?.message || 'Error al crear producto',
        values: payload
      });
    }

    console.log('[ADMIN /products/new] Producto creado, redirigiendo a /admin/products');
    throw redirect(303, '/admin/products');
  }
};
