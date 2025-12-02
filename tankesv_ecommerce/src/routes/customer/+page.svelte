<!-- src/routes/customer/+page.svelte -->
<script>
  export let data;

  const ordersResponse = data.ordersResponse;
  const addressesResponse = data.addressesResponse;
  const cartResponse = data.cartResponse;

  // Normalizar respuestas (content, data, items, etc.)
  const normalizeList = (res) => {
    if (!res) return [];
    const c = res.content ?? res.data ?? res;
    if (Array.isArray(c)) return c;
    if (Array.isArray(c?.data)) return c.data;
    if (Array.isArray(c?.items)) return c.items;
    return [];
  };

  const orders = normalizeList(ordersResponse);
  const addresses = normalizeList(addressesResponse);

  // Carrito
  const rawCart = cartResponse?.content ?? cartResponse?.data ?? cartResponse;
  const cartItems = Array.isArray(rawCart?.items)
    ? rawCart.items
    : normalizeList(rawCart);

  const cartId = rawCart?.id ?? null;
  const cartCurrency = rawCart?.currency ?? 'USD';

  const ordersCount = orders.length;
  const addressesCount = addresses.length;

  // Cantidad total en carrito
  const cartCount = cartItems.reduce((acc, item) => {
    const qty = Number(item.quantity ?? 1);
    return acc + qty;
  }, 0);

  // Subtotal del carrito (asumimos que price.price / unit_price ya viene en decimales)
  const cartSubtotal = cartItems.reduce((acc, item) => {
    const qty = Number(item.quantity ?? 1);
    const unit = Number(item.price?.price ?? item.unit_price ?? 0);
    return acc + qty * unit;
  }, 0);

  // Formateo de dinero en decimales (SIN dividir entre 100)
  const formatMoney = (amount) => {
    const value = Number(amount ?? 0);
    return value.toLocaleString('es-SV', {
      style: 'currency',
      currency: cartCurrency,
      minimumFractionDigits: 2
    });
  };

  // Total de la orden: usa total_amount si existe; si no, calcula desde order_items
  const getOrderTotal = (order) => {
    if (order?.total_amount != null) {
      return Number(order.total_amount);
    }

    if (Array.isArray(order?.order_items)) {
      return order.order_items.reduce((acc, item) => {
        const qty = Number(item.quantity ?? 1);
        const unit = Number(item.unit_price ?? 0);
        return acc + qty * unit;
      }, 0);
    }

    return 0;
  };

  // Formato simple de fecha (puedes mejorarlo luego si quieres)
  const formatDate = (iso) => {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('es-SV', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  // Últimos 3 pedidos
  const lastOrders = orders.slice(0, 3);
</script>

<section class="general-font-style general-bg-style space-y-8 py-4">
  <!-- Encabezado -->
  <header class="flex flex-col gap-2">
    <h1 class="text-2xl md:text-3xl font-bold font-style-blue">
      Hola 👋, este es tu panel de cliente
    </h1>
    <p class="text-sm opacity-80">
      Revisa el estado de tus pedidos, tu carrito actual y tus direcciones de envío desde un solo lugar.
    </p>
  </header>

  <!-- Cards de resumen -->
  <div class="grid gap-4 md:grid-cols-3">
    <!-- Pedidos -->
    <a
      href="/customer/orders"
      class="dashboard-element-style block hover:shadow transition-shadow"
    >
      <div class="flex items-center justify-between mb-2">
        <h2 class="font-semibold font-style-blue text-lg">Mis pedidos</h2>
        <span class="text-xs px-2 py-0.5 rounded-full bg-(--color-primary)/20 text-(--color-primary)">
          {ordersCount} {ordersCount === 1 ? 'pedido' : 'pedidos'}
        </span>
      </div>
      <p class="text-sm opacity-80">
        Revisa el historial de tus compras, estados de envío y detalles de cada orden.
      </p>
      <div class="mt-3 text-sm font-semibold text-(--color-primary)">
        Ver todos los pedidos →
      </div>
    </a>

    <!-- Carrito -->
    <a
      href="/customer/cart"
      class="dashboard-element-style block hover:shadow transition-shadow"
    >
      <div class="flex items-center justify-between mb-2">
        <h2 class="font-semibold font-style-blue text-lg">Mi carrito</h2>
        <span class="text-xs px-2 py-0.5 rounded-full bg-(--color-primary)/20 text-(--color-primary)">
          {cartCount} {cartCount === 1 ? 'artículo' : 'artículos'}
        </span>
      </div>

      {#if cartCount > 0}
        <p class="text-sm opacity-80">
          Tienes productos listos para finalizar tu compra.
        </p>
        <p class="mt-2 text-sm font-semibold">
          Subtotal:
          <span class="font-bold text-(--color-primary)">
            {formatMoney(cartSubtotal)}
          </span>
        </p>
      {:else}
        <p class="text-sm opacity-80">
          Aún no tienes productos en el carrito.
        </p>
      {/if}

      <div class="mt-3 text-sm font-semibold text-(--color-primary)">
        Ir al carrito →
      </div>
    </a>

    <!-- Direcciones -->
    <a
      href="/customer/addresses"
      class="dashboard-element-style block hover:shadow transition-shadow"
    >
      <div class="flex items-center justify-between mb-2">
        <h2 class="font-semibold font-style-blue text-lg">Mis direcciones</h2>
        <span class="text-xs px-2 py-0.5 rounded-full bg-(--color-primary)/20 text-(--color-primary)">
          {addressesCount} {addressesCount === 1 ? 'dirección' : 'direcciones'}
        </span>
      </div>

      {#if addressesCount > 0}
        <p class="text-sm opacity-80">
          Gestiona tus direcciones de envío.
        </p>
      {:else}
        <p class="text-sm opacity-80">
          Aún no tienes direcciones guardadas.
        </p>
      {/if}

      <div class="mt-3 text-sm font-semibold text-(--color-primary)">
        Administrar direcciones →
      </div>
    </a>
  </div>

  <!-- Últimos pedidos -->
  <section class="space-y-3">
    <div class="flex items-center justify-between">
      <h2 class="text-lg font-semibold font-style-blue">Tus últimos pedidos</h2>
      <a
        href="/customer/orders"
        class="text-sm text-(--color-primary) hover:text-(--color-primary-dark) font-medium"
      >
        Ver todos →
      </a>
    </div>

    {#if lastOrders.length === 0}
      <p class="text-sm opacity-80">
        Aún no has realizado ningún pedido. Cuando hagas tu primera compra, aparecerá aquí 🎉
      </p>
    {:else}
      <div class="dashboard-table-style overflow-hidden">
        <table class="w-full text-sm">
          <thead class="opacity-80">
            <tr>
              <th class="px-4 py-2 text-left">Orden</th>
              <th class="px-4 py-2 text-left">Fecha</th>
              <!-- <th class="px-4 py-2 text-left">Estado</th> -->
              <th class="px-4 py-2 text-right">Total</th>
              <th class="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {#each lastOrders as order}
              <tr class="border-t border-(--color-font)/20 hover:bg-(--color-background)/40 transition">
                <td class="px-4 py-2 font-semibold">#{order.id}</td>
                <td class="px-4 py-2">{formatDate(order.created_at)}</td>
                <!-- <td class="px-4 py-2">
                  <span class="px-2 py-0.5 rounded-full text-xs bg-(--color-primary)/20 text-(--color-primary)">
                    {order.status ?? order.status_label ?? 'Pendiente'}
                  </span>
                </td> -->
                <td class="px-4 py-2 text-right font-semibold">
                  {#if getOrderTotal(order) > 0}
                    {formatMoney(getOrderTotal(order))}
                  {:else}
                    {formatMoney(0)}
                  {/if}
                </td>
                <td class="px-4 py-2 text-right">
                  <a
                    href={`/customer/orders/${order.id}`}
                    class="text-xs text-(--color-primary) hover:text-(--color-primary-dark) font-semibold"
                  >
                    Ver detalle →
                  </a>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </section>

  <!-- Accesos rápidos -->
  <section class="space-y-3">
    <h2 class="text-lg font-semibold font-style-blue">Accesos rápidos</h2>
    <div class="grid gap-3 md:grid-cols-3">
      <a
        href="/catalog"
        class="dashboard-element-style hover:shadow transition-shadow text-sm flex justify-between items-center"
      >
        <span>Seguir comprando</span>
        <span>→</span>
      </a>
      <a
        href="/customer/orders"
        class="dashboard-element-style hover:shadow transition-shadow text-sm flex justify-between items-center"
      >
        <span>Ver mis pedidos</span>
        <span>→</span>
      </a>
      <a
        href="/customer/addresses"
        class="dashboard-element-style hover:shadow transition-shadow text-sm flex justify-between items-center"
      >
        <span>Administrar direcciones</span>
        <span>→</span>
      </a>
    </div>
  </section>
</section>
