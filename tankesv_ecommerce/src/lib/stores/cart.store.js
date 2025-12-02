// src/lib/stores/cart.store.js
import { writable } from 'svelte/store';
import { getActiveCart } from '$lib/api/services/cart.service';

// Carrito actual
export const cart = writable(null);

// 🔹 Nuevo: estado global de si el mini-carrito está abierto o no
export const cartOpen = writable(false);

// Inicializar carrito desde la API
export async function initCart() {
  try {
    const { cart: activeCart } = await getActiveCart();
    cart.set(activeCart);
  } catch (e) {
    console.error('[initCart] Error al obtener carrito', e);
    cart.set(null);
  }
}

// Contar cantidad de ítems
export function getCartItemsCount(cartValue) {
  if (!cartValue || !cartValue.items) return 0;
  return cartValue.items.reduce((acc, item) => acc + (item.quantity ?? 0), 0);
}

// 🔹 Helpers para controlar el mini-carrito desde cualquier componente
export function openCart() {
  cartOpen.set(true);
}

export function closeCart() {
  cartOpen.set(false);
}

export function toggleCart() {
  cartOpen.update((v) => !v);
}
