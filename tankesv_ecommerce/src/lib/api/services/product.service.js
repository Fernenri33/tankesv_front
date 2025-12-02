// src/lib/api/services/product.service.js
import { get } from '$lib/api/fetcher';

/** Carga y mapea un producto por id desde /api/catalog/:id */
export async function loadProductById(id) {
  const json = await get(`/catalog/${id}`);

  console.log(json);

  // Tu API: { success, message, data: { ...producto... } }
  const raw = json?.data ?? null;
  if (!raw) return { product: null };

  const prices = Array.isArray(raw.prices)
    ? raw.prices.map((pr) => ({
        id: Number(pr.id),
        name: pr.name ?? '',
        description: pr.description ?? '',
        quantity: Number(pr.quantity ?? 1),
        price: Number(pr.price ?? 0),
        status: pr.status ?? 'inactive',
        discount: pr.discount
          ? {
              id: Number(pr.discount.id),
              name: pr.discount.name ?? null,
              description: pr.discount.description ?? null,
              // en tu respuesta viene como "cuantity"
              percent: Number(pr.discount.cuantity ?? 0)
            }
          : null
      }))
    : [];

  const product = {
    id: Number(raw.id),
    name: raw.name ?? '',
    sku: raw.sku ?? '',
    description: raw.description ?? '',
    image: raw.imagen ?? raw.image ?? null,
    available_quantity: Number(raw.available_quantity ?? 0),
    warehouse_quantity: Number(raw.warehouse_quantity ?? 0),
    unit: raw.unit?.name ?? null,
    status: raw.status ?? null,
    created_at: raw.created_at,
    updated_at: raw.updated_at,
    prices
  };

  return { product };
}

/** Calcula precio final con descuento si existe */
export function computePrice(pr) {
  const base = Number(pr?.price ?? 0);
  const pct = Number(pr?.discount?.percent ?? 0);
  const final = base * (1 - pct / 100);
  return { base, final, pct };
}
