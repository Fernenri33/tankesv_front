<script>
  import { onMount } from 'svelte';
  import { loadCategoriesPage } from '../lib/api/services/categories.service';

  let loading = true;
  let error = null;
  let page = 1;
  let categories = [];
  let meta = null;

  async function loadPage(p = 1) {
    loading = true; error = null;
    try {
      const { categories: list, meta: m } = await loadCategoriesPage(p);
      categories = list; meta = m; page = m.current_page;
    } catch (e) {
      console.error(e); error = 'No se pudieron cargar las categorías.';
    } finally { loading = false; }
  }
  const goNext = () => meta?.next_page_url && loadPage(page + 1);
  const goPrev = () => meta?.prev_page_url && loadPage(page - 1);

  onMount(() => loadPage(1));
</script>

<section class="general-bg-style text-(--color-font) py-10 flex items-center justify-center">
  <div class="max-w-7xl mx-auto px-6 text-center w-full">
    <header class="mb-6">
      <h2 class="font-style-blue text-2xl">Categorías</h2>
      <p class="font-sans opacity-80 text-sm">
        Explora las categorías disponibles en la tienda.
      </p>
    </header>

    {#if loading}
      <div
        role="status"
        aria-live="polite"
        class="flex flex-wrap justify-center gap-4"
      >
        {#each Array(8) as _}
          <div class="dashboard-element-style animate-pulse h-28 w-64" />
        {/each}
      </div>
    {:else if error}
      <div class="dashboard-element-style border border-(--color-element) mx-auto">
        <p class="font-sans">⚠️ {error}</p>
      </div>
    {:else if categories.length === 0}
      <div class="dashboard-element-style mx-auto">
        <p class="font-sans">No hay categorías por mostrar.</p>
      </div>
    {:else}
      <!-- Contenedor centrado con flex -->
      <div
        class="flex flex-wrap justify-center gap-6"
        aria-live="polite"
      >
        {#each categories as c}
          <article class="dashboard-element-style flex flex-col justify-between w-64">
            <div>
              <h3 class="font-serif text-lg text-(--color-primary)">{c.name}</h3>
              {#if c.description}
                <p class="font-sans text-sm opacity-80 mt-1">{c.description}</p>
              {/if}
            </div>
            <a
              href={`/catalog`}
              class="mt-4 inline-block text-sm font-sans px-3 py-2 rounded-lg bg-(--color-primary) text-white hover:bg-(--color-primary-dark) transition"
              aria-label={`Ver productos en la categoría ${c.name}`}
              title={`Ver productos en ${c.name}`}
            >
              Ver productos
            </a>
          </article>
        {/each}
      </div>

      {#if meta && (meta.last_page > 1)}
        <div class="flex items-center justify-center mt-6 gap-4">
          <button
            class="px-4 py-2 rounded-lg bg-(--color-element) hover:opacity-90 disabled:opacity-40"
            on:click={goPrev}
            disabled={!meta.prev_page_url}
          >
            « Anterior
          </button>

          <span class="font-sans text-sm opacity-80">
            Página {meta.current_page} de {meta.last_page}
          </span>

          <button
            class="px-4 py-2 rounded-lg bg-(--color-element) hover:opacity-90 disabled:opacity-40"
            on:click={goNext}
            disabled={!meta.next_page_url}
          >
            Siguiente »
          </button>
        </div>
      {/if}
    {/if}
  </div>
</section>

<style>
  .h-28 {
    height: 7rem;
  }
</style>
