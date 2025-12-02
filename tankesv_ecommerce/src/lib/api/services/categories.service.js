// src/lib/services/categories.service.js
import { getPaginated } from '$lib/api/fetcher';
import { parseContent } from '$lib/api/parsers';

/** @param {number} [page=1] */
export async function loadCategoriesPage(page = 1) {
  const json = await getPaginated('/categories', page);
  const { data, meta } = parseContent(json);
  // mapeo opcional por si quieres sanear campos
  const categories = data.map((c) => ({
    id: Number(c.id),
    name: String(c.name ?? ''),
    description: c.description ?? null
  }));
  return { categories, meta };
}
