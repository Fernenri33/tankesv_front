<script>
  import { onMount, createEventDispatcher } from 'svelte';
  import { loadProductById, computePrice } from '../lib/api/services/product.service';
  import { money } from '$lib/utils/formatters.js';
  import { addCartItem } from '$lib/api/services/cart.service';
  import { initCart } from '$lib/stores/cart.store';

  export let id;                 // id del producto
  export let currency = 'USD';   // por si cambias formato más adelante

  const dispatch = createEventDispatcher();

  let loading = true;
  let error = null;
  let product = null;

  let selectedPriceId = null;
  let quantityPackages = 1; // cantidad de “paquetes” (según price.quantity)

  // estado para el botón / feedback
  let adding = false;
  let addMessage = null;
  let addMessageType = null; // 'success' | 'error'

  async function loadProduct() {
    loading = true;
    error = null;
    product = null;
    addMessage = null;
    addMessageType = null;

    try {
      const { product: p } = await loadProductById(id);
      product = p;
      if (!p) throw new Error('No encontrado');

      const firstActive = p.prices.find((pr) => pr.status === 'active') ?? p.prices[0];
      selectedPriceId = firstActive?.id ?? null;
      quantityPackages = 1;
    } catch (e) {
      console.error(e);
      error = 'No se pudo cargar el producto.';
    } finally {
      loading = false;
    }
  }

  onMount(() => {
    loadProduct();
  });

  $: selectedPrice = product?.prices?.find((p) => p.id === selectedPriceId);
  $: totals = selectedPrice ? computePrice(selectedPrice) : null;

  const fallbackImg = 'https://dummyimage.com/800x600/eeeeee/aaaaaa.png&text=Sin+imagen';

  async function addToCart() {
    if (!product || !selectedPrice) return;

    const maxUnits = Number(product.available_quantity ?? 0);
    if (maxUnits <= 0) {
      addMessage = 'Este producto no tiene stock disponible.';
      addMessageType = 'error';
      return;
    }

    const unitsPerPackage = Number(selectedPrice.quantity ?? 1);
    const totalUnits = quantityPackages * unitsPerPackage;

    // Aseguramos que no se pase del stock
    if (totalUnits > maxUnits) {
      addMessage = `Solo hay ${maxUnits} unidades en stock.`;
      addMessageType = 'error';
      // Ajustamos a lo máximo permitido en paquetes
      const maxPackages = Math.max(1, Math.floor(maxUnits / unitsPerPackage));
      quantityPackages = maxPackages;
      return;
    }

    adding = true;
    addMessage = null;
    addMessageType = null;

    try {
      // IMPORTANTE: aquí asumo que quantity es "paquetes".
      // Si la API espera unidades, cambia a `quantity: totalUnits`.
      const { success, message, cart } = await addCartItem({
        price_id: selectedPrice.id,
        quantity: quantityPackages
      });

      if (!success) {
        addMessage = message || 'No se pudo agregar el producto al carrito.';
        addMessageType = 'error';
        return;
      }

      addMessage = message || 'Producto agregado al carrito.';
      addMessageType = 'success';

      // Refrescamos el store global del carrito
      initCart(); // ya sabe llamar a /completecart

      // Disparamos evento por si el padre quiere reaccionar
      dispatch('addtocart', {
        cart,
        product,
        price: selectedPrice,
        quantityPackages,
        totalUnits
      });
    } catch (e) {
      console.error(e);
      addMessage = 'Ocurrió un error al agregar al carrito.';
      addMessageType = 'error';
    } finally {
      adding = false;
    }
  }
</script>


<section class="general-bg-style text-(--color-font) py-10">
  <div class="max-w-6xl mx-auto px-6">
    <header class="mb-6">
      <h2 class="font-style-blue text-3xl">Detalle de producto</h2>
      <p class="font-sans opacity-80 text-base">Información, precio y disponibilidad.</p>
    </header>

    {#if loading}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="dashboard-element-style animate-pulse h-80"></div>
        <div class="dashboard-element-style animate-pulse h-80"></div>
      </div>
    {:else if error}
      <div class="dashboard-element-style">
        <p class="font-sans text-base">⚠️ {error}</p>
      </div>
    {:else if product}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Imagen -->
        <div class="dashboard-element-style content-center">
          <img
            src={product.image || fallbackImg}
            alt={product.name}
            class="w-full h-80 object-contain bg-white rounded-xl"
            loading="lazy"
            on:error={(e) => (e.currentTarget.src = fallbackImg)}
          />
        </div>

        <!-- Info -->
        <div class="dashboard-element-style">
          <div class="space-y-2">
            <h1 class="font-serif text-3xl text-(--color-primary)">{product.name}</h1>
            <p class="font-sans text-sm opacity-70">SKU: {product.sku}</p>

            {#if product.description}
              <p class="font-sans opacity-90 mt-2 text-base">{product.description}</p>
            {/if}

            <div class="flex flex-wrap items-center gap-3 mt-2">
              {#if product.available_quantity > 0}
                <span class="px-2 py-1 text-sm rounded bg-emerald-100 text-emerald-700">En stock: {product.available_quantity}</span>
              {:else}
                <span class="px-2 py-1 text-sm rounded bg-rose-100 text-rose-700">Sin stock</span>
              {/if}
              {#if product.unit}
                <span class="text-sm opacity-70">Unidad: {product.unit}</span>
              {/if}
              <span class="text-sm opacity-60">Estado: {product.status}</span>
            </div>
          </div>

          <!-- Precios -->
          {#if product.prices && product.prices.length}
            <div class="mt-4">
              <label class="block font-sans text-base opacity-80 mb-2">Opciones de precio</label>
              <div class="space-y-2">
                {#each product.prices as pr}
                  <button
                    type="button"
                    class={`w-full rounded-lg border px-3 py-2 text-left transition
                    ${pr.id === selectedPriceId ? 'border-(--color-primary)' : 'border-(--color-element) hover:border-(--color-primary)'}`}
                    on:click={() => (selectedPriceId = pr.id)}
                  >
                    <div class="flex items-center justify-between gap-3">
                      <div>
                        <div class="font-sans text-base">{pr.name || `x${pr.quantity}`}</div>
                        {#if pr.description}
                          <div class="text-sm opacity-70">{pr.description}</div>
                        {/if}
                        {#if pr.quantity > 1}
                          <div class="text-sm opacity-70 mt-0.5">Presentación: {pr.quantity} unidades</div>
                        {/if}
                      </div>

                      {#if computePrice(pr).pct > 0}
                        <div class="text-right">
                          <div class="text-base line-through opacity-60">{money(computePrice(pr).base, currency)}</div>
                          <div class="font-serif text-xl">{money(computePrice(pr).final, currency)}</div>
                          <div class="text-sm text-emerald-700">
                            -{computePrice(pr).pct}% {pr.discount?.name ? `(${pr.discount.name})` : ''}
                          </div>
                        </div>
                      {:else}
                        <div class="text-right">
                          <div class="font-serif text-xl">{money(computePrice(pr).base, currency)}</div>
                        </div>
                      {/if}
                    </div>
                  </button>
                {/each}
              </div>
            </div>
          {/if}

          <!-- Cantidad + CTA -->
          <div class="mt-4 flex items-end gap-4">
            <div>
              <label class="block font-sans text-base opacity-80">Cantidad</label>
              <input
                type="number"
                min="1"
                max={Math.max(1, Number(product.available_quantity ?? 1))}
                bind:value={quantityPackages}
                class="mt-1 w-28 px-3 py-2 text-base rounded-lg border border-(--color-element) focus:outline-none focus:ring-2 focus:ring-(--color-primary)"
              />
              {#if selectedPrice?.quantity > 1}
                <div class="text-sm opacity-70 mt-1">
                  Total unidades: {quantityPackages * Number(selectedPrice.quantity)}
                </div>
              {/if}
            </div>

            <button
              class="px-5 py-3 text-base rounded-lg bg-(--color-primary) text-white hover:bg-(--color-primary-dark) transition disabled:opacity-50"
              on:click={addToCart}
              disabled={!selectedPrice || product.available_quantity <= 0}
              aria-label="Agregar al carrito"
            >
              {#if selectedPrice}
                Agregar al carrito {money(totals.final, currency)}
              {:else}
                Agregar
              {/if}
            </button>
          </div>

          <div class="mt-4 text-sm opacity-60">
            Creado: {new Date(product.created_at).toLocaleString('es-SV')}
            · Actualizado: {new Date(product.updated_at).toLocaleString('es-SV')}
          </div>
        </div>
      </div>
    {/if}
  </div>
</section>

<style>
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
