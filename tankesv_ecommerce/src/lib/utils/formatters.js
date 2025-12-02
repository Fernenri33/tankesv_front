// src/lib/utils/formatters.js
const moneyFmt = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });
const dateFmt = new Intl.DateTimeFormat('es-MX', { year: 'numeric', month: 'short', day: '2-digit' });

export const money = (n, currency = 'USD') =>
  new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(n ?? 0));


export const discountLabel = (type, value) => {
  const t = (type ?? '').toString().toLowerCase();
  const v = Number(value ?? 0);
  if (t.includes('percent')) return `${v}% OFF`;
  if (t.includes('fixed') || t.includes('amount') || t.includes('value')) return `${money(v)} OFF`;
  return v > 0 ? `${v}% OFF` : 'Descuento';
};

export const statusBadgeClass = (status) => {
  const s = (status ?? '').toLowerCase();
  if (s === 'active') return 'bg-green-100 text-green-800';
  if (s === 'inactive') return 'bg-red-100 text-red-800';
  return 'bg-(--color-element) text-(--color-font)';
};
