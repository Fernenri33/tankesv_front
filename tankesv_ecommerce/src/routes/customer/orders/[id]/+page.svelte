<!-- src/routes/customer/orders/[id]/+page.svelte -->
<script lang="ts">
  import { money } from '$lib/utils/formatters.js';

  export let data;

  const orderResponse = data.order;
  const order = orderResponse?.content;
  const items = order?.order_items ?? [];

  // Precio unitario como número para cálculos
  const itemUnitPrice = (item) => {
    const raw = item.unit_price ?? item.price?.price ?? 0;
    return parseFloat(raw) || 0;
  };

  // Cantidad real considerando packs (ej: 1 * 5 = 5 unidades)
  const itemRealQuantity = (item) => {
    const lineQty = item.quantity ?? 1;           // veces que se agregó ese price
    const packQty = item.price?.quantity ?? 1;    // cuántas unidades trae el pack
    return lineQty * packQty;
  };

  // Subtotal por item
  const itemTotal = (item) => {
    const qty = itemRealQuantity(item);
    const price = itemUnitPrice(item);
    // Redondear a 2 decimales para evitar errores de punto flotante
    return Math.round(price * qty * 100) / 100;
  };

  // Total de la orden
  const orderTotal = items.reduce((acc, item) => acc + itemTotal(item), 0);

  // Moneda preferida
  const orderCurrency =
    items[0]?.currency ??
    items[0]?.price?.currency ??
    order?.currency ??
    'USD';

  // Moneda por item
  const getItemCurrency = (item) =>
    item.currency ?? item.price?.currency ?? orderCurrency;

  // Imagen del producto (image_url o imagen)
  const getProductImage = (item) =>
    item.product?.image_url ?? item.product?.imagen ?? null;
</script>

<section class="space-y-6 general-font-style">
  <div class="flex items-center justify-between gap-4">
    <h2 class="text-2xl font-bold font-style-blue">
      Detalle de Orden #{order?.id}
    </h2>

    <a
      href="/customer/orders"
      class="text-sm text-(--color-primary) hover:text-(--color-primary-dark) font-semibold"
    >
      ← Volver a mis órdenes
    </a>
  </div>

  {#if order}
    <div class="dashboard-element-style space-y-6">
      <!-- Datos generales -->
      <div class="grid gap-4 md:grid-cols-3 text-sm">
        <div>
          <p class="font-semibold text-(--color-primary)">ID de orden</p>
          <p>{order.id}</p>
        </div>

        <div>
          <p class="font-semibold text-(--color-primary)">Creada</p>
          <p>{new Date(order.created_at).toLocaleString()}</p>
        </div>
      </div>

      <h3 class="text-lg font-semibold">Items de la orden</h3>

      {#if items.length}
        <div class="dashboard-table-style overflow-hidden">
          <div class="overflow-auto">
            <table class="min-w-full text-sm">
              <thead class="border-b border-(--color-primary)/20 text-left">
                <tr>
                  <th class="p-4 font-semibold text-(--color-primary)">Producto</th>
                  <th class="p-4 font-semibold text-(--color-primary)">Cantidad</th>
                  <th class="p-4 font-semibold text-(--color-primary)">Precio unitario</th>
                  <th class="p-4 font-semibold text-(--color-primary)">Subtotal</th>
                </tr>
              </thead>

              <tbody>
                {#each items as item}
                  <tr class="border-b border-(--color-primary)/10 hover:bg-(--color-primary)/5 transition-colors">
                    <!-- Producto -->
                    <td class="p-4">
                      <div class="flex items-center gap-3">
                        {#if getProductImage(item)}
                          <img
                            src={getProductImage(item)}
                            alt={item.product?.name}
                            class="w-12 h-12 rounded object-cover shadow-sm"
                          />
                        {/if}

                        <div class="flex flex-col">
                          <span class="font-semibold">
                            {item.product?.name ?? 'Producto #' + item.product_id}
                          </span>
                          <span class="text-xs text-(--color-font)/60">
                            ID: {item.product_id}
                          </span>
                        </div>
                      </div>
                    </td>

                    <!-- Cantidad real (packs * cantidad) -->
                    <td class="p-4">
                      {itemRealQuantity(item)}
                    </td>

                    <!-- Precio unitario (con símbolo de dólar vía money) -->
                    <td class="p-4">
                      {money(itemUnitPrice(item), getItemCurrency(item))}
                    </td>

                    <!-- Subtotal -->
                    <td class="p-4 font-semibold">
                      {money(itemTotal(item), getItemCurrency(item))}
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Total de la orden -->
        <div class="flex justify-end mt-4">
          <div class="text-right">
            <p class="text-sm text-(--color-font)/70">Total de la orden</p>
            <p class="text-xl font-bold font-style-blue">
              {money(orderTotal, orderCurrency)}
            </p>
          </div>
        </div>
      {:else}
        <p class="text-(--color-font)/60 text-sm">
          Esta orden no tiene items.
        </p>
      {/if}
    </div>
  {:else}
    <div class="dashboard-element-style text-center py-8">
      <p class="text-(--color-font)/60">
        No se pudo cargar la información de la orden.
      </p>
    </div>
  {/if}
</section>
