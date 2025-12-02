<script>
  import { goto } from '$app/navigation';
  import { checkoutCart } from '$lib/api/services/cart.service';
  import { cart } from '$lib/stores/cart.store';
  import { getCartItemsCount } from '$lib/stores/cart.store';

  let isProcessing = false;
  let errorMessage = '';

  $: totalItems = getCartItemsCount($cart);
  $: subtotal = $cart?.items?.reduce((sum, item) => {
    const price = item.price?.price || 0;
    const quantity = item.quantity || 0;
    return sum + (price * quantity);
  }, 0) || 0;

  // Calcular total con descuentos si aplica
  $: total = $cart?.items?.reduce((sum, item) => {
    const basePrice = item.price?.price || 0;
    const discount = item.price?.discount?.percentage || 0;
    const finalPrice = basePrice - (basePrice * discount / 100);
    const quantity = item.quantity || 0;
    return sum + (finalPrice * quantity);
  }, 0) || 0;

  async function handleCheckout() {
    if (!$cart?.id) {
      errorMessage = 'No hay un carrito activo';
      return;
    }

    isProcessing = true;
    errorMessage = '';

    const result = await checkoutCart($cart.id);

    isProcessing = false;

    if (result.success) {
      console.log('✅ Checkout completado:', result.cart);
      goto('/order-confirmation');
      cart.set(null);
    } else {
      errorMessage = result.message;
      console.error('❌ Error en checkout:', result.errors);
    }
  }

  function formatPrice(cents) {
    return (cents / 100).toFixed(2);
  }
</script>

<div class="general-bg-style general-font-style min-h-screen py-8 px-4">
  <div class="max-w-6xl mx-auto">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="font-style-blue text-4xl mb-2">Finalizar Compra</h1>
      <p class="text-(--color-font) opacity-70">Revisa tu pedido antes de confirmar</p>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <!-- Resumen de productos -->
      <div class="lg:col-span-2 space-y-4">
        <div class="dashboard-element-style">
          <h2 class="font-style-blue text-2xl mb-4">Tu Carrito ({totalItems} {totalItems === 1 ? 'producto' : 'productos'})</h2>
          
          {#if !$cart || !$cart.items || $cart.items.length === 0}
            <div class="text-center py-12">
              <svg class="w-24 h-24 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p class="text-lg opacity-70">Tu carrito está vacío</p>
              <button 
                on:click={() => goto('/products')}
                class="mt-4 secondary-bg-style text-white px-6 py-2 rounded-lg hover:opacity-90 transition"
              >
                Ver Productos
              </button>
            </div>
          {:else}
            <div class="space-y-3">
              {#each $cart.items as item (item.id)}
                <div class="flex gap-4 p-4 rounded-lg bg-(--color-background) bg-opacity-50">
                  <!-- Imagen del producto -->
                  <div class="w-20 h-20 rounded-lg bg-(--color-primary-light) flex items-center justify-center flex-shrink-0">
                    {#if item.price?.product?.image}
                      <img src={item.price.product.image} alt={item.price.product.name} class="w-full h-full object-cover rounded-lg" />
                    {:else}
                      <svg class="w-10 h-10 text-(--color-primary)" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    {/if}
                  </div>

                  <!-- Detalles del producto -->
                  <div class="flex-1">
                    <h3 class="font-semibold text-lg mb-1">{item.price?.product?.name || 'Producto'}</h3>
                    <p class="text-sm opacity-70 mb-2">{item.price?.product?.description || ''}</p>
                    <div class="flex items-center gap-3 text-sm">
                      <span class="opacity-70">Cantidad: <span class="font-semibold">{item.quantity}</span></span>
                      {#if item.price?.discount}
                        <span class="text-(--color-primary) font-semibold">-{item.price.discount.percentage}%</span>
                      {/if}
                    </div>
                  </div>

                  <!-- Precio -->
                  <div class="text-right flex flex-col justify-between">
                    {#if item.price?.discount}
                      <div>
                        <p class="text-sm line-through opacity-50">${formatPrice(item.price.price * item.quantity)}</p>
                        <p class="text-lg font-semibold text-(--color-primary)">
                          ${formatPrice((item.price.price - (item.price.price * item.price.discount.percentage / 100)) * item.quantity)}
                        </p>
                      </div>
                    {:else}
                      <p class="text-lg font-semibold">${formatPrice(item.price?.price * item.quantity || 0)}</p>
                    {/if}
                  </div>
                </div>
              {/each}
            </div>
          {/if}
        </div>
      </div>

      <!-- Resumen del pedido -->
      <div class="lg:col-span-1">
        <div class="dashboard-element-style sticky top-4">
          <h2 class="font-style-blue text-2xl mb-6">Resumen</h2>

          <div class="space-y-3 mb-6">
            <div class="flex justify-between text-sm">
              <span class="opacity-70">Subtotal</span>
              <span class="font-semibold">${formatPrice(subtotal)}</span>
            </div>
            
            {#if subtotal !== total}
              <div class="flex justify-between text-sm text-(--color-primary)">
                <span>Descuentos</span>
                <span class="font-semibold">-${formatPrice(subtotal - total)}</span>
              </div>
            {/if}

            <div class="border-t border-(--color-font) border-opacity-10 pt-3 mt-3">
              <div class="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span class="text-(--color-primary)">${formatPrice(total)}</span>
              </div>
            </div>
          </div>

          {#if errorMessage}
            <div class="mb-4 p-3 rounded-lg bg-red-100 dark:bg-red-900 dark:bg-opacity-30 text-red-700 dark:text-red-300 text-sm">
              {errorMessage}
            </div>
          {/if}

          <button
            on:click={handleCheckout}
            disabled={isProcessing || !$cart?.items?.length}
            class="w-full secondary-bg-style text-white py-3 rounded-lg font-semibold
                   hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed
                   flex items-center justify-center gap-2"
          >
            {#if isProcessing}
              <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Procesando...</span>
            {:else}
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>Confirmar Pedido</span>
            {/if}
          </button>

          <button
            on:click={() => goto('/products')}
            class="w-full mt-3 bg-(--color-element) py-3 rounded-lg font-semibold
                   hover:bg-opacity-70 transition"
          >
            Continuar Comprando
          </button>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  /* Animación suave para los errores */
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  div:has(> .dashboard-element-style) {
    animation: slideIn 0.3s ease-out;
  }
</style>