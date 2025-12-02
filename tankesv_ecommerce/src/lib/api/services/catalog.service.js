// src/lib/services/catalog.service.js
import { getPaginated } from '$lib/api/fetcher';

/** Carga la página del catálogo desde /api/catalog */
export async function loadCatalogPage(page = 1, endpoint = '/catalog') {
  // getPaginated ahora maneja correctamente los parámetros existentes
  const json = await getPaginated(endpoint, page);

  // La API viene como { success, message, data: { current_page, data: [...] } }
  const root = json?.data ?? {};
  const list = Array.isArray(root?.data) ? root.data : [];

  const meta = {
    current_page: root?.current_page ?? 1,
    last_page: root?.last_page ?? 1,
    next_page_url: root?.next_page_url ?? null,
    prev_page_url: root?.prev_page_url ?? null,
    total: root?.total ?? list.length,
    per_page: root?.per_page ?? list.length,
    to: root?.to ?? list.length,
    from: root?.from ?? (list.length ? 1 : 0)
  };

  const products = list.map((p) => ({
    id: Number(p.id),
    name: p.name ?? '',
    sku: p.sku ?? '',
    description: p.description ?? '',
    image: p.imagen ?? p.image ?? null,
    available_quantity: Number(p.available_quantity ?? 0),
    unit: p.unit?.name ?? null,
    status: p.status ?? null,
    min_price: Number(p.min_sellable_price ?? (p.prices?.[0]?.price ?? 0)),
    prices: Array.isArray(p.prices)
      ? p.prices.map(pr => ({
          ...pr,
          quantity: Number(pr.quantity ?? 1),
          price: Number(pr.price ?? 0)
        }))
      : []
  }));

  return { products, meta };
}