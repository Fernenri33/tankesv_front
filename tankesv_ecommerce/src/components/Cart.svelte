<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { cart, initCart, getCartItemsCount } from '$lib/stores/cart.store';
  import { removeCartItem, checkoutCart } from '$lib/api/services/cart.service';

  let removingItemId = null;
  let errorMessage = '';
  let successMessage = '';
  let loading = true;
  let isCheckingOut = false;

  // Derivados del store
  $: cartCount = getCartItemsCount($cart);
  $: cartItems = $cart?.items ?? [];
  $: cartId = $cart?.id ?? null;

  // Subtotal simple: precio * cantidad (si no hay quantity, asumimos 1)
  $: subtotal = cartItems.reduce((acc, item) => {
    const qty = item.quantity ?? 1;
    const unit = Number(item.price?.price ?? 0);
    return acc + qty * unit;
  }, 0);

  async function handleRemove(item) {
    if (!item?.id) return;

    removingItemId = item.id;
    errorMessage = '';
    successMessage = '';

    const result = await removeCartItem(item.id);

    removingItemId = null;

    if (result.success && result.cart) {
      cart.set(result.cart);
    } else {
      errorMessage = result.message || 'No se pudo eliminar el producto.';
    }
  }

  async function handleCheckout() {
    if (!cartId || cartItems.length === 0) return;

    isCheckingOut = true;
    errorMessage = '';
    successMessage = '';

    const result = await checkoutCart(cartId);

    isCheckingOut = false;

    if (!result.success) {
      errorMessage = result.message || 'No se pudo completar el checkout.';
      return;
    }

    // Actualizar carrito (probablemente vacío o cerrado)
    if (result.cart) {
      cart.set(result.cart);
    }

    // Redirigir al historial de órdenes
    goto('/customer/orders');
    // Si después quieres ir al detalle:
    // if (result.order?.id) goto(`/customer/orders/${result.order.id}`);
  }

  onMount(async () => {
    await initCart();
    loading = false;
  });
</script>

<section class="general-bg-style general-font-style min-h-[calc(100vh-6rem)]">
  <div class="max-w-6xl mx-auto px-4 py-8">
    <div class="flex items-center justify-between gap-4 mb-6">
      <h1 class="text-2xl font-bold font-style-blue">Mi carrito</h1>

      <a
        href="/catalog"
        class="text-xs sm:text-sm text-(--color-primary) hover:text-(--color-primary-dark) font-semibold"
      >
        ← Seguir comprando
      </a>
    </div>

    {#if loading}
      <p class="text-sm text-gray-400">Cargando carrito...</p>

    {:else if !$cart}
      <!-- No hay carrito (usuario no autenticado) -->
      <div class="dashboard-element-style max-w-md border border-(--color-border)/60">
        <p class="text-sm mb-3">
          Debes iniciar sesión para usar el carrito.
        </p>
        <a
          href="/login"
          class="inline-block text-sm bg-(--color-primary) text-white px-4 py-2.5 rounded-lg hover:bg-(--color-primary-dark) transition"
        >
          Iniciar sesión
        </a>
      </div>

    {:else if cartItems.length === 0}
      <!-- Carrito vacío -->
      <div class="dashboard-element-style max-w-md border border-(--color-border)/60">
        <p class="text-sm text-gray-400 mb-4">
          Tu carrito está vacío.
        </p>
        <a
          href="/catalog"
          class="inline-block text-sm bg-(--color-primary) text-white px-4 py-2.5 rounded-lg hover:bg-(--color-primary-dark) transition"
        >
          Ir al catálogo
        </a>
      </div>

    {:else}
      <!-- Carrito con items -->
      {#if errorMessage}
        <p class="text-sm text-red-500 mb-4">{errorMessage}</p>
      {/if}

      {#if successMessage}
        <p class="text-sm text-green-500 mb-4">{successMessage}</p>
      {/if}

      <div class="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 lg:gap-8 items-start">
        <!-- Lista de productos -->
        <div class="dashboard-element-style border border-(--color-border)/60">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-lg font-semibold">Productos</h2>
            <p class="text-xs text-gray-400">
              {cartCount} {cartCount === 1 ? 'producto' : 'productos'}
            </p>
          </div>

          <div class="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
            {#each cartItems as item}
              {#if item.price?.product}
                <article
                  class="flex flex-col sm:flex-row gap-4 items-start sm:items-center border-b border-(--color-border)/40 pb-4 last:border-b-0"
                >
                  <!-- Imagen -->
                  <div class="flex-shrink-0">
                    {#if item.price.product.imagen}
                      <img
                        src={item.price.product.imagen}
                        alt={item.price.product.name}
                        class="h-20 w-20 rounded-xl object-cover bg-(--color-background)"
                      />
                    {:else}
                      <div
                        class="h-20 w-20 rounded-xl bg-(--color-background) flex items-center justify-center text-[11px] text-gray-400"
                      >
                        Sin imagen
                      </div>
                    {/if}
                  </div>

                  <!-- Info -->
                  <div class="flex-1 min-w-0 w-full">
                    <div class="flex justify-between gap-3">
                      <div class="min-w-0">
                        <h3 class="text-sm font-medium truncate">
                          {item.price.product.name}
                        </h3>

                        {#if item.price.product.sku}
                          <p class="text-[11px] text-gray-400">
                            SKU: {item.price.product.sku}
                          </p>
                        {/if}

                        <p class="text-[12px] text-gray-400 mt-1">
                          Precio unidad: ${item.price.price}
                        </p>

                        {#if item.price.discount}
                          <p
                            class="inline-flex items-center gap-1 mt-1 text-[11px] text-(--color-primary-light) bg-(--color-primary)/20 px-2 py-0.5 rounded-full"
                          >
                            <span>Descuento:</span>
                            <span class="font-semibold">
                              {item.price.discount.cuantity}%
                            </span>
                          </p>
                        {/if}

                        {#if item.quantity}
                          <p class="mt-2 text-[12px] text-gray-400">
                            Cantidad: <span class="font-medium">{item.quantity}</span>
                          </p>
                        {/if}
                      </div>

                      <!-- Total por línea -->
                      <div class="text-right flex-shrink-0">
                        {#if item.quantity}
                          <p class="text-[11px] text-gray-400">
                            ${item.price.price} x {item.quantity}
                          </p>
                        {/if}
                        <p class="text-sm font-semibold mt-1">
                          ${Number(item.price.price) * (item.quantity ?? 1)}
                        </p>
                      </div>
                    </div>

                    <!-- Acciones -->
                    <div class="mt-3 flex flex-wrap gap-3 items-center">
                      <button
                        type="button"
                        class="text-[11px] text-red-500 hover:text-red-600 disabled:opacity-50"
                        on:click={() => handleRemove(item)}
                        disabled={removingItemId === item.id}
                      >
                        {#if removingItemId === item.id}
                          Eliminando...
                        {:else}
                          Eliminar
                        {/if}
                      </button>
                    </div>
                  </div>
                </article>
              {/if}
            {/each}
          </div>
        </div>

        <!-- Resumen -->
        <aside class="dashboard-element-style border border-(--color-border)/60 sticky top-24">
          <h2 class="text-lg font-semibold mb-4">Resumen</h2>

          <div class="space-y-2 text-sm mb-4">
            <div class="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            <!-- Aquí luego puedes agregar envío, impuestos, etc. -->
          </div>

          <button
            type="button"
            class="block w-full text-center text-sm bg-(--color-primary) text-white py-2.5 rounded-lg hover:bg-(--color-primary-dark) transition mb-2 disabled:opacity-60"
            on:click={handleCheckout}
            disabled={isCheckingOut || !cartId || cartItems.length === 0}
          >
            {#if isCheckingOut}
              Procesando...
            {:else}
              Ir a pagar
            {/if}
          </button>

          <p class="text-[11px] text-gray-400 text-center mt-2">
            Podrás ver el detalle de tu compra en la sección de órdenes.
          </p>
        </aside>
      </div>
    {/if}
  </div>
</section>