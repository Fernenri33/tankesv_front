<!-- src/routes/customer/cart/+page.svelte -->
<script lang="ts">
  export let data;
  const cart = data.cart;
  const carts = cart?.content?.data ?? [];
</script>

<section class="space-y-6 general-font-style">
  <h2 class="text-2xl font-bold font-style-blue">Mis Carritos</h2>

  {#if carts.length}
    <div class="dashboard-table-style overflow-hidden">
      <div class="overflow-auto">
        <table class="min-w-full text-sm">
          <thead class="border-b border-(--color-primary)/20">
            <tr>
              <th class="text-left p-4 font-semibold text-(--color-primary)">ID</th>
              <th class="text-left p-4 font-semibold text-(--color-primary)">Estado</th>
              <th class="text-left p-4 font-semibold text-(--color-primary)">Creado</th>
              <!-- <th class="text-left p-4 font-semibold text-(--color-primary)">Acciones</th> -->
            </tr>
          </thead>

          <tbody>
            {#each carts as item}
              <tr class="border-b border-(--color-primary)/10 hover:bg-(--color-primary)/5 transition-colors">
                <td class="p-4">{item.id}</td>

                <td class="p-4">
                  <span
                    class="px-3 py-1.5 rounded-full text-xs font-semibold
                    {item.status === 'active'
                      ? 'bg-(--color-primary) text-white'
                      : 'bg-gray-500 text-white'}"
                  >
                    {item.status}
                  </span>
                </td>

                <td class="p-4 text-(--color-font)/80">
                  {new Date(item.created_at).toLocaleString()}
                </td>

                <!-- <td class="p-4">
                  
                    <a href={`/customer/orders/${item.id}`}
                    class="text-(--color-primary) hover:text-(--color-primary-dark) font-semibold transition-colors"
                  >
                    Ver detalles →
                  </a>
                </td> -->
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  {:else}
    <div class="dashboard-element-style text-center py-8">
      <p class="text-(--color-font)/60">No tienes carritos disponibles.</p>
    </div>
  {/if}
</section>