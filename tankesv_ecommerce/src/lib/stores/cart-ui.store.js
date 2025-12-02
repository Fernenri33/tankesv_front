// src/lib/stores/cart-ui.store.js
import { writable } from 'svelte/store';

export const cartIsOpen = writable(false);

export function openCart() {
  cartIsOpen.set(true);
}

export function closeCart() {
  cartIsOpen.set(false);
}

export function toggleCart() {
  cartIsOpen.update((v) => !v);
}
