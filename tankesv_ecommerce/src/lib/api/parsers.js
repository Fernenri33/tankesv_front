// src/lib/api/parsers.js
/** Normaliza respuestas {content:{data,...}} o {data,...} o {items,...} */
export function parseContent(json) {
  const content = json?.content ?? json ?? {};
  const data = content?.data ?? content?.items ?? [];
  return {
    data: Array.isArray(data) ? data : [],
    meta: {
      current_page: content?.current_page ?? 1,
      last_page: content?.last_page ?? 1,
      next_page_url: content?.next_page_url ?? null,
      prev_page_url: content?.prev_page_url ?? null,
      total: content?.total ?? (Array.isArray(data) ? data.length : 0),
      per_page: content?.per_page ?? (Array.isArray(data) ? data.length : 0),
      to: content?.to ?? (Array.isArray(data) ? data.length : 0),
      from: content?.from ?? (Array.isArray(data) && data.length ? 1 : 0)
    }
  };
}
