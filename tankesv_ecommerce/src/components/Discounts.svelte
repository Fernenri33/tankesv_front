<script>
  import { onMount } from 'svelte';
  import { loadDiscountsPage } from '../lib/api/services/discounts.service';
  import { dateRange, discountLabel, statusBadgeClass, money } from '../lib/utils/formatters';

  let loading = true;
  let error = null;
  let page = 1;
  let discounts = [];
  let meta = null;

  async function loadPage(p = 1) {
    loading = true; error = null;
    try {
      const { discounts: list, meta: m } = await loadDiscountsPage(p);
      discounts = list; meta = m; page = m.current_page;
    } catch (e) {
      console.error(e); error = 'No se pudieron cargar los descuentos.';
    } finally { loading = false; }
  }
  const goNext = () => meta?.next_page_url && loadPage(page + 1);
  const goPrev = () => meta?.prev_page_url && loadPage(page - 1);

  // Helpers opcionales si prefieres mantener nombres antiguos
  const formatRange = (s, e) => dateRange(s, e);
  const formatDiscountLabel = (d) => discountLabel(d.type, d.value);

  onMount(() => loadPage(1));
</script>
<!-- tu markup actual centrado con flex se queda igual -->


<section class="general-bg-style text-(--color-font) py-12 flex items-center justify-center">
  <div class="max-w-7xl mx-auto px-6 text-center w-full">
    <header class="mb-6">
      <h2 class="font-style-blue text-2xl">Descuentos</h2>
      <p class="font-sans opacity-80 text-sm">Ofertas y promociones activas de la tienda.</p>
    </header>

    {#if loading}
      <div role="status" aria-live="polite" class="flex flex-wrap justify-center gap-4">
        {#each Array(6) as _}
          <div class="dashboard-element-style animate-pulse h-32 w-64" />
        {/each}
      </div>
    {:else if error}
      <div class="dashboard-element-style mx-auto">
        <p class="font-sans">⚠️ {error}</p>
      </div>
    {:else if !discounts.length}
      <div class="dashboard-element-style mx-auto">
        <p class="font-sans">No hay descuentos por ahora.</p>
      </div>
    {:else}
      <!-- Contenedor centrado con flex -->
      <div class="flex flex-wrap justify-center gap-6" aria-live="polite">
        {#each discounts as d}
          <article class="dashboard-element-style flex flex-col justify-between w-64 text-left">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <h3 class="font-serif text-lg text-(--color-primary) truncate">
                  {d.name ?? 'Descuento'}
                </h3>
                {#if d.description}
                  <p class="font-sans text-sm opacity-80 mt-1 line-clamp-2">{d.description}</p>
                {/if}
              </div>
              <span class={"px-2 py-1 text-xs rounded-lg whitespace-nowrap " + statusBadgeClass(d.status)}>
                {d.status ?? '—'}
              </span>
            </div>

            {#if formatRange(d.start_date, d.end_date)}
              <p class="font-sans text-xs opacity-70 mt-3">
                Vigencia: {formatRange(d.start_date, d.end_date)}
              </p>
            {/if}

            <a
              href="/shop"
              class="mt-4 inline-block text-sm font-sans px-3 py-2 rounded-lg bg-(--color-primary) text-white hover:bg-(--color-primary-dark) transition self-start"
              aria-label="Ver productos con descuento"
              title="Ver productos con descuento"
            >
              Ver productos
            </a>
          </article>
        {/each}
      </div>

      {#if meta && meta.last_page > 1}
        <div class="flex items-center justify-center mt-6 gap-4">
          <button
            class="px-4 py-2 rounded-lg bg-(--color-element) hover:opacity-90 disabled:opacity-40"
            on:click={goPrev}
            disabled={!meta.prev_page_url}
            aria-label="Página anterior"
            title="Página anterior"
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
            aria-label="Página siguiente"
            title="Página siguiente"
          >
            Siguiente »
          </button>
        </div>
      {/if}
    {/if}
  </div>
</section>

<style>
  /* Si usas line-clamp de Tailwind, perfecto; si no, puedes mantener este fallback */
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .h-32 { height: 8rem; }
</style>
