// src/lib/api/services/cart.service.js
import { authenticatedFetch } from '$lib/api/fetcher';

export async function getActiveCart() {
  const res = await authenticatedFetch('/completecart', {
    method: 'GET'
  });

  if (!res.ok) {
    return {
      success: false,
      message: 'No se pudo obtener el carrito',
      cart: null
    };
  }

  const json = await res.json();

  const cart = json.data ?? null;

  return {
    success: json.success ?? true,
    message: json.message ?? null,
    cart
  };
}

/**
 * POST /cart/items
 * body: price_id (int), quantity (int>=1)
 * Devuelve: { success, message, data: cart }
 */
export async function addCartItem({ price_id, quantity = 1 }) {
  const res = await authenticatedFetch('/cart/items', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      price_id,
      quantity
    })
  });

  let json;
  try {
    json = await res.json();
  } catch {
    json = null;
  }

  if (!res.ok) {
    return {
      success: false,
      message: json?.message || 'No se pudo agregar el producto al carrito',
      cart: null,
      status: res.status
    };
  }

  // El endpoint devuelve el carrito en "data"
  const cart = json?.data ?? null;

  return {
    success: json?.success ?? true,
    message: json?.message ?? 'Producto agregado al carrito',
    cart,
    status: res.status
  };
}

/**
 * DELETE /cart/items/{item}
 * Devuelve: { success, message, data: cart }
 */
export async function removeCartItem(itemId) {
  const res = await authenticatedFetch(`/cart/items/${itemId}`, {
    method: 'DELETE'
  });

  let json;
  try {
    json = await res.json();
  } catch {
    json = null;
  }

  if (!res.ok || !json?.success) {
    return {
      success: false,
      message: json?.message || 'No se pudo eliminar el producto del carrito',
      cart: null,
      status: res.status
    };
  }

  const cart = json?.data ?? null;

  return {
    success: true,
    message: json?.message ?? 'Producto eliminado del carrito',
    cart,
    status: res.status
  };
}

/**
 * POST /cart/{cartId}/checkout
 * Ejecuta el checkout: crea la orden, descuenta stock, cierra el carrito
 * Posibles respuestas del backend:
 *  - { success, message, data: { cart, order } }
 *  - { success, message, data: cart }
 */
export async function checkoutCart(cartId) {
  const res = await authenticatedFetch(`/cart/${cartId}/checkout`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  });

  let json;
  try {
    json = await res.json();
  } catch {
    json = null;
  }

  if (!res.ok || !json?.success) {
    return {
      success: false,
      message: json?.message || 'No se pudo completar el checkout',
      cart: null,
      order: null,
      status: res.status,
      errors: json?.errors || null
    };
  }

  const data = json?.data ?? null;

  // Soporta tanto data = cart como data = { cart, order }
  const cart = data?.cart ?? data ?? null;
  const order = data?.order ?? null;

  return {
    success: true,
    message: json?.message ?? 'Checkout completado exitosamente',
    cart,
    order,
    status: res.status
  };
}
