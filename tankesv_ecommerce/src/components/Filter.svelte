<!-- src/lib/components/CatalogFilters.svelte -->
<script>
  import { createEventDispatcher, onMount } from 'svelte';

  const dispatch = createEventDispatcher();

  export let value = {
    q: '',
    category_id: '',
    subcategory_id: [],
    min_price: '',
    max_price: '',
    available_only: false,
    sort: '',
    per_page: 20
  };

  // Opcionales: listas precargadas para selects
  export let categories = [];      // [{ id, name }]
  export let subcategories = [];   // [{ id, name }]

  let local = structuredClone(value);
  let searchTimer;

  function emit() {
    // normaliza: vacíos -> undefined
    const filters = {
      ...local,
      category_id: local.category_id || undefined,
      subcategory_id:
        Array.isArray(local.subcategory_id) && local.subcategory_id.length
          ? local.subcategory_id
          : undefined,
      min_price: local.min_price || undefined,
      max_price: local.max_price || undefined,
      sort: local.sort || undefined,
      per_page: Number(local.per_page || 20)
    };
    dispatch('change', { filters });
  }

  function onSearchInput(e) {
    local.q = e.currentTarget.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(emit, 300); // debounce
  }

  function toggleSubcategory(id) {
    const set = new Set(local.subcategory_id ?? []);
    set.has(id) ? set.delete(id) : set.add(id);
    local.subcategory_id = Array.from(set);
    emit();
  }

  $: if (value) {
    // Si el padre cambia 'value', actualizamos (evita loops)
    local = { ...local, ...value };
  }

  onMount(() => {
    emit();
  });
</script>

<div class="grid gap-3 md:grid-cols-4 p-3 bg-white/60 rounded-xl shadow">
  <!-- Búsqueda -->
  <div class="md:col-span-2">
    <label class="text-sm font-medium">Buscar</label>
    <input
      class="w-full mt-1 rounded-lg border px-3 py-2"
      placeholder="Nombre, descripción, SKU..."
      value={local.q}
      on:input={onSearchInput}
    />
  </div>

  <!-- Orden -->
  <div>
    <label class="text-sm font-medium">Ordenar por</label>
    <select class="w-full mt-1 rounded-lg border px-3 py-2" bind:value={local.sort} on:change={emit}>
      <option value="">Relevancia</option>
      <option value="price_asc">Precio ↑</option>
      <option value="price_desc">Precio ↓</option>
      <option value="newest">Más nuevos</option>
      <option value="oldest">Más antiguos</option>
    </select>
  </div>

  <!-- Per page -->
  <div>
    <label class="text-sm font-medium">Por página</label>
    <select class="w-full mt-1 rounded-lg border px-3 py-2" bind:value={local.per_page} on:change={emit}>
      <option>12</option>
      <option>20</option>
      <option>30</option>
      <option>50</option>
      <option>100</option>
    </select>
  </div>

  <!-- Rango de precio -->
  <div>
    <label class="text-sm font-medium">Precio mínimo</label>
    <input class="w-full mt-1 rounded-lg border px-3 py-2" type="number" min="0" bind:value={local.min_price} on:change={emit} />
  </div>
  <div>
    <label class="text-sm font-medium">Precio máximo</label>
    <input class="w-full mt-1 rounded-lg border px-3 py-2" type="number" min="0" bind:value={local.max_price} on:change={emit} />
  </div>

  <!-- Disponibilidad -->
  <div class="flex items-end">
    <label class="flex items-center gap-2">
      <input type="checkbox" bind:checked={local.available_only} on:change={emit} />
      <span>Solo disponibles</span>
    </label>
  </div>

  <!-- Categoría -->
  <div>
    <label class="text-sm font-medium">Categoría</label>
    <select class="w-full mt-1 rounded-lg border px-3 py-2" bind:value={local.category_id} on:change={emit}>
      <option value="">Todas</option>
      {#each categories as c}
        <option value={c.id}>{c.name}</option>
      {/each}
    </select>
  </div>

  <!-- Subcategorías (multi) -->
  {#if subcategories?.length}
    <div class="md:col-span-4">
      <label class="text-sm font-medium">Subcategorías</label>
      <div class="mt-2 flex flex-wrap gap-2">
        {#each subcategories as s}
          <button
            type="button"
            class="px-3 py-1 rounded-full border text-sm"
            class:selected={local.subcategory_id?.includes(s.id)}
            on:click={() => toggleSubcategory(s.id)}
          >
            {s.name}
          </button>
        {/each}
      </div>
    </div>
  {/if}
</div>

<style>
  .selected {
    border-color: var(--accent, #000);
    outline: 2px solid var(--accent, #000);
  }
</style>
