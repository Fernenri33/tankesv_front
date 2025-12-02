<script lang="ts">
  export let data;
  export let form; // resultado de la última action (si falló)

  // REACTIVOS
  $: products = data.products ?? [];
  $: pagination = data.pagination ?? null;

  // páginas [1, 2, 3, ...]
  $: pages =
    pagination && pagination.last_page
      ? Array.from({ length: pagination.last_page }, (_, i) => i + 1)
      : [];
</script>

<div class="space-y-6 general-font-style">
  <!-- Header -->
  <div class="flex items-center justify-between">
    <div>
      <h2 class="font-serif text-2xl text-(--color-primary)">Productos</h2>
      <p class="text-sm opacity-70">Administra los productos del ecommerce.</p>
    </div>

    <!-- Nuevo producto: ahora navega a otra vista -->
    <a
      href="/admin/products/new"
      class="px-4 py-2 rounded-xl bg-(--color-primary) text-white text-sm font-medium hover:bg-(--color-primary-dark)"
    >
      + Nuevo producto
    </a>
  </div>

  <!-- Error global de la acción delete -->
  {#if form?.message}
    <div class="rounded-lg border border-red-400 text-red-600 px-4 py-2 text-sm">
      {form.message}
    </div>
  {/if}

  <!-- Lista o vacío -->
  {#if !products || products.length === 0}
    <div class="text-sm opacity-70">No hay productos registrados.</div>
  {:else}
    <!-- CONTENEDOR -->
    <div class="dashboard-table-style overflow-x-auto">
      <table class="min-w-full text-sm general-font-style">
        <thead class="bg-(--color-element)/60">
          <tr>
            <th class="px-4 py-2 text-left font-semibold">ID</th>
            <th class="px-4 py-2 text-left font-semibold">Nombre</th>
            <th class="px-4 py-2 text-left font-semibold">SKU</th>
            <th class="px-4 py-2 text-left font-semibold">Descripción</th>
            <th class="px-4 py-2 text-right font-semibold">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {#each products as product}
            <tr class="border-t border-(--color-element)/40 hover:bg-(--color-element)/30">
              <td class="px-4 py-2">{product.id}</td>
              <td class="px-4 py-2">{product.name}</td>
              <td class="px-4 py-2">{product.sku}</td>
              <td class="px-4 py-2 line-clamp-2 max-w-xs">
                {product.description}
              </td>
              <td class="px-4 py-2 text-right space-x-2">
                <!-- Editar: navega a vista independiente -->
                <a
                  href={`/admin/products/${product.id}/edit`}
                  class="px-3 py-1 rounded-lg border border-(--color-element) text-xs hover:bg-(--color-element)"
                >
                  Editar
                </a>

                <!-- Eliminar: se mantiene como acción -->
                <form method="POST" action="?/delete" class="inline">
                  <input type="hidden" name="id" value={product.id} />
                  <button
                    type="submit"
                    class="px-3 py-1 rounded-lg bg-red-600 text-white text-xs hover:bg-red-700"
                    on:click={(e) => {
                      if (!confirm('¿Eliminar este producto?')) {
                        e.preventDefault();
                      }
                    }}
                  >
                    Eliminar
                  </button>
                </form>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>

      <!-- PAGINACIÓN -->
      {#if pagination}
        <div class="mt-4 flex items-center justify-between text-xs px-4 pb-4 general-font-style">
          <p class="opacity-70">
            Página {pagination.current_page} de {pagination.last_page} — {pagination.total} productos
          </p>

          <nav class="flex items-center gap-1">
            {#if pagination.current_page > 1}
              <a
                href={`?page=${pagination.current_page - 1}`}
                class="px-2 py-1 rounded-lg border border-(--color-element) hover:bg-(--color-element)/40"
              >
                « Anterior
              </a>
            {/if}

            {#each pages as p}
              <a
                href={`?page=${p}`}
                class="px-2 py-1 rounded-lg border border-(--color-element) hover:bg-(--color-element)/40
                {p === pagination.current_page ? 'bg-(--color-primary) text-white' : ''}"
              >
                {p}
              </a>
            {/each}

            {#if pagination.current_page < pagination.last_page}
              <a
                href={`?page=${pagination.current_page + 1}`}
                class="px-2 py-1 rounded-lg border border-(--color-element) hover:bg-(--color-element)/40"
              >
                Siguiente »
              </a>
            {/if}
          </nav>
        </div>
      {/if}
    </div>
  {/if}
</div>
