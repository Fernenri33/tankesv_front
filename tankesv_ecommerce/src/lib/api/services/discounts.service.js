// src/lib/services/discounts.service.js
import { getPaginated } from '$lib/api/fetcher';
import { parseContent } from '$lib/api/parsers';

export async function loadDiscountsPage(page = 1) {
  const json = await getPaginated('/discounts', page);
  const { data, meta } = parseContent(json);
  const discounts = data.map((d) => ({
    id: Number(d.id),
    name: d.name ?? null,
    description: d.description ?? null,
    code: d.code ?? null,
    type: d.type ?? null,
    value: d.value ?? null,
    status: d.status ?? null,
    start_date: d.start_date ?? null,
    end_date: d.end_date ?? null
  }));
  return { discounts, meta };
}
