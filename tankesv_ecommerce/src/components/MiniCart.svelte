<script>
  import { onMount } from 'svelte';
  import { cart, initCart, getCartItemsCount } from '$lib/stores/cart.store';
  import { removeCartItem } from '$lib/api/services/cart.service';

  let isCartOpen = false;
  let removingItemId = null;
  let errorMessage = '';

  // Contador derivado del store
  $: cartCount = getCartItemsCount($cart);

  // Ítems reales del carrito (API: data.items[])
  $: cartItems = $cart?.items ?? [];

  function toggleCart() {
    isCartOpen = !isCartOpen;
  }

  async function handleRemove(item) {
    if (!item?.id) return;

    removingItemId = item.id;
    errorMessage = '';

    const result = await removeCartItem(item.id);

    removingItemId = null;

    if (result.success && result.cart) {
      cart.set(result.cart);
    } else {
      errorMessage = result.message || 'No se pudo eliminar el producto.';
    }
  }

  onMount(() => {
    initCart();
  });
</script>

<div class="relative">
  <!-- Botón Carrito -->
  <button
    type="button"
    class="relative bg-(--color-primary) text-white px-4 py-2 rounded-lg hover:bg-(--color-primary-dark) transition flex items-center gap-2"
    on:click={toggleCart}
    aria-haspopup="dialog"
    aria-expanded={isCartOpen}
  >
    <span>Carrito</span>

    {#if cartCount > 0}
      <span
        class="absolute -top-2 -right-2 bg-red-500 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
      >
        {cartCount}
      </span>
    {/if}
  </button>

  <!-- Mini Carrito -->
  {#if isCartOpen}
    <div
      class="absolute right-0 top-[110%] w-96 bg-(--color-element) text-(--color-font) rounded-2xl shadow-xl border border-(--color-border) p-5 z-50"
    >
      <div class="flex justify-between items-center mb-4">
        <h3 class="font-semibold text-sm tracking-wide">Mi carrito</h3>
        <button
          class="text-[11px] uppercase tracking-wide px-2 py-1 rounded-full text-gray-300 hover:text-white hover:bg-white/5 transition"
          on:click={() => (isCartOpen = false)}
        >
          Cerrar
        </button>
      </div>

      {#if errorMessage}
        <p class="text-[11px] text-red-500 mb-2">{errorMessage}</p>
      {/if}

      {#if !$cart}
        <p class="text-xs mb-3">Debes iniciar sesión para usar el carrito.</p>
        <a
          href="/login"
          class="block text-center text-xs bg-(--color-primary) text-white py-2.5 rounded-lg hover:bg-(--color-primary-dark) transition"
        >
          Iniciar sesión
        </a>

      {:else if cartItems.length === 0}
        <p class="text-xs text-gray-400">Tu carrito está vacío.</p>

      {:else}
        <ul class="max-h-72 overflow-y-auto space-y-3 mb-4 text-xs pr-1">
          {#each cartItems as item}
            <li class="flex gap-3 items-center bg-(--color-background) rounded-xl p-3 border border-(--color-border)/40">
              
              <!-- Imagen -->
              <div class="flex-shrink-0">
                {#if item.price?.product?.imagen}
                  <img
                    src={item.price.product.imagen}
                    alt={item.price.product.name}
                    class="h-14 w-14 rounded-lg object-cover bg-(--color-element)"
                  />
                {:else}
                  <div class="h-14 w-14 rounded-lg bg-(--color-element) flex items-center justify-center text-[10px] text-gray-400">
                    Sin imagen
                  </div>
                {/if}
              </div>

              <!-- Info producto -->
              <div class="flex-1 min-w-0">
                <p class="font-medium text-[13px] truncate">{item.price.product.name}</p>

                {#if item.price?.product?.sku}
                  <p class="text-[10px] text-gray-400">SKU: {item.price.product.sku}</p>
                {/if}

                <p class="text-[11px] text-gray-500 mt-0.5">
                  Precio unidad: ${item.price.price}
                </p>

                {#if item.price?.discount}
                  <p
                    class="inline-flex items-center gap-1 mt-1 text-[10px] text-(--color-primary-dark) bg-(--color-primary)/10 px-2 py-0.5 rounded-full"
                  >
                    <span>Descuento:</span>
                    <span class="font-semibold">{item.price.discount.cuantity}%</span>
                  </p>
                {/if}

                <!-- Botón eliminar -->
                <button
                  class="mt-3 inline-flex items-center justify-center px-3 py-1.5 text-[11px] font-semibold rounded-full border border-red-500/70 text-red-400 hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  on:click={() => handleRemove(item)}
                  disabled={removingItemId === item.id}
                >
                  {#if removingItemId === item.id}
                    Eliminando...
                  {:else}
                    Eliminar producto
                  {/if}
                </button>
              </div>

              <!-- Precio a la derecha -->
              <div class="flex flex-col items-end justify-between ml-1">
                <span class="font-semibold text-[12px]">${item.price.price}</span>
              </div>
            </li>
          {/each}
        </ul>

        <div class="flex flex-col gap-2">
          <a
            href="/cart"
            class="block text-center text-xs bg-(--color-primary) text-white py-2.5 rounded-lg hover:bg-(--color-primary-dark) transition"
          >
            Ver carrito completo
          </a>
          <!-- <a
            href="/checkout"
            class="block text-center text-xs bg-(--color-primary-dark) text-white py-2.5 rounded-lg hover:opacity-90 transition"
          >
            Ir a pagar
          </a> -->
        </div>
      {/if}
    </div>
  {/if}
</div>
