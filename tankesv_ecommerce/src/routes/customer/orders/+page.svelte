<!-- src/routes/customer/orders/+page.svelte -->
<script lang="ts">
  export let data;
  const ordersResponse = data.orders;
  const orders = ordersResponse?.content?.data ?? [];
</script>

<section class="space-y-6 general-font-style">
  <h2 class="text-2xl font-bold font-style-blue">Mis Órdenes</h2>

  {#if orders.length}
    <div class="dashboard-table-style overflow-hidden">
      <div class="overflow-auto">
        <table class="min-w-full text-sm">
          <thead class="border-b border-(--color-primary)/20">
            <tr>
              <th class="text-left p-4 font-semibold text-(--color-primary)">ID</th>
              <th class="text-left p-4 font-semibold text-(--color-primary)">Items</th>
              <th class="text-left p-4 font-semibold text-(--color-primary)">Creada</th>
              <th class="text-left p-4 font-semibold text-(--color-primary)">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {#each orders as order}
              <tr class="border-b border-(--color-primary)/10 hover:bg-(--color-primary)/5 transition-colors">
                <td class="p-4">{order.id}</td>

                <td class="p-4">
                  {order.order_items?.length ?? 0}
                </td>

                <td class="p-4 text-(--color-font)/80">
                  {new Date(order.created_at).toLocaleString()}
                </td>

                <td class="p-4">
                  <a
                    href={`/customer/orders/${order.id}`}
                    class="text-(--color-primary) hover:text-(--color-primary-dark) font-semibold transition-colors"
                  >
                    Ver detalles →
                  </a>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  {:else}
    <div class="dashboard-element-style text-center py-8">
      <p class="text-(--color-font)/60">No tienes órdenes disponibles.</p>
    </div>
  {/if}
</section>
