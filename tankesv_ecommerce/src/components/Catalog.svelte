<script>
  import { onMount } from "svelte";
  import { loadCatalogPage } from "../lib/api/services/catalog.service";
  import { money } from "../lib/utils/formatters.js";
  import { addCartItem } from "../lib/api/services/cart.service.js";
  import { cart as cartStore } from "$lib/stores/cart.store";

  let loading = true;
  let error = null;

  let products = [];
  let meta = null;

  // Feedback del carrito
  let cartMessage = null;
  let cartError = null;
  let addingProductId = null;

  // Estado de filtros con valores desde URL
  let filters = {
    q: "",
    min_price: "",
    max_price: "",
    sort: "",
    available_only: false,
  };

  // Página actual
  let currentPage = 1;

  // Construir query string para API
  function buildApiQuery() {
    const params = new URLSearchParams();
    if (filters.q) params.append("q", filters.q);
    if (filters.min_price) params.append("min_price", filters.min_price);
    if (filters.max_price) params.append("max_price", filters.max_price);
    if (filters.sort) params.append("sort", filters.sort);
    if (filters.available_only) params.append("available_only", "true");
    return params.toString();
  }

  // Actualizar URL del navegador
  function syncUrl() {
    const params = new URLSearchParams();
    if (filters.q) params.append("q", filters.q);
    if (filters.min_price) params.append("min_price", filters.min_price);
    if (filters.max_price) params.append("max_price", filters.max_price);
    if (filters.sort) params.append("sort", filters.sort);
    if (filters.available_only) params.append("available_only", "true");
    if (currentPage > 1) params.append("page", currentPage.toString());

    const queryString = params.toString();
    const newUrl = queryString ? `/catalog?${queryString}` : "/catalog";
    
    if (typeof window !== 'undefined') {
      window.history.replaceState({}, "", newUrl);
    }
  }

  // Cargar página con filtros actuales
  async function loadData(page = 1) {
    // console.group('🔄 loadData');
    // console.log('Página solicitada:', page);
    // console.log('Filtros actuales:', filters);
    
    loading = true;
    error = null;
    currentPage = page;

    try {
      const queryString = buildApiQuery();
      const endpoint = queryString ? `/catalog?${queryString}` : "/catalog";

      // console.log('Endpoint construido:', endpoint);
      // console.log('Llamando a loadCatalogPage con página:', page);

      const { products: list, meta: m } = await loadCatalogPage(page, endpoint);
      
      // console.log('Respuesta de loadCatalogPage:', {
      //   productosRecibidos: list.length,
      //   metaRecibida: m
      // });
      
      products = list;
      meta = m;
      currentPage = m.current_page;

      syncUrl();

      // console.log("✅ Datos cargados exitosamente:", { 
      //   productos: products.length, 
      //   páginaActual: currentPage, 
      //   totalPáginas: meta.last_page,
      //   hayAnterior: !!meta.prev_page_url,
      //   haySiguiente: !!meta.next_page_url
      // });
    } catch (e) {
      // console.error("❌ Error al cargar catálogo:", e);
      error = "No se pudo cargar el catálogo.";
    } finally {
      loading = false;
      // console.groupEnd();
    }
  }

  // Aplicar filtros (resetea a página 1)
  function applyFilters() {
    // console.log("Aplicando filtros:", filters);
    loadData(1);
  }

  // Limpiar filtros
  function clearFilters() {
    filters = {
      q: "",
      min_price: "",
      max_price: "",
      sort: "",
      available_only: false,
    };
    // console.log("Filtros limpiados");
    loadData(1);
  }

  // Navegación
  function goNext() {
    if (meta?.next_page_url && !loading) {
      // console.log(`Navegando a página ${currentPage + 1}`);
      loadData(currentPage + 1);
    }
  }

  function goPrev() {
    if (meta?.prev_page_url && !loading) {
      // console.log(`Navegando a página ${currentPage - 1}`);
      loadData(currentPage - 1);
    }
  }

  // Agregar al carrito
  async function addToCart(product) {
    cartError = null;
    cartMessage = null;

    const firstPrice =
      product.prices && product.prices.length ? product.prices[0] : null;

    if (!firstPrice || !firstPrice.id) {
      cartError = "No se encontró un precio válido para este producto.";
      return;
    }

    addingProductId = product.id;

    try {
      const {
        success,
        message,
        cart: newCart,
      } = await addCartItem({
        price_id: firstPrice.id,
        quantity: 1,
      });

      if (!success) {
        cartError = message || "No se pudo agregar el producto al carrito.";
        return;
      }

      cartMessage = message || "Producto agregado al carrito.";

      if (newCart) {
        cartStore.set(newCart);
      }
    } catch (e) {
      // console.error(e);
      cartError = "Ocurrió un error al agregar el producto al carrito.";
    } finally {
      addingProductId = null;
    }
  }

  // Inicializar desde URL
  onMount(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      
      // Leer filtros desde URL
      filters.q = urlParams.get("q") || "";
      filters.min_price = urlParams.get("min_price") || "";
      filters.max_price = urlParams.get("max_price") || "";
      filters.sort = urlParams.get("sort") || "";
      filters.available_only = urlParams.get("available_only") === "true";
      
      // Leer página desde URL
      const pageParam = urlParams.get("page");
      const initialPage = pageParam ? parseInt(pageParam, 10) : 1;

      // console.log("Filtros iniciales desde URL:", filters);
      // console.log("Página inicial:", initialPage);

      loadData(initialPage);
    } else {
      loadData(1);
    }
  });
</script>

<section
  class="general-bg-style text-(--color-font) py-12 min-h-screen flex items-center justify-center"
>
  <div class="max-w-7xl mx-auto px-6 text-center w-full">
    <header class="mb-6">
      <h2 class="font-style-blue text-4xl">Catálogo</h2>
      <p class="font-sans opacity-80 text-sm">
        Explora nuestros productos disponibles.
      </p>
    </header>

    <!-- Sección de Filtros -->
    <div class="dashboard-element-style mb-8 text-left">
      <h3 class="font-style-blue text-xl font-bold mb-4">Filtros</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <!-- Búsqueda -->
        <div class="flex flex-col">
          <label for="search" class="mb-2 font-sans text-sm font-medium"
            >Buscar</label
          >
          <input
            id="search"
            type="text"
            bind:value={filters.q}
            placeholder="Nombre o descripción..."
            on:keypress={(e) => e.key === "Enter" && applyFilters()}
            class="px-4 py-2 rounded-lg bg-(--color-background) border-2 border-transparent focus:border-(--color-primary) outline-none transition-colors font-sans"
          />
        </div>

        <!-- Precio mínimo -->
        <div class="flex flex-col">
          <label for="min_price" class="mb-2 font-sans text-sm font-medium"
            >Precio mínimo</label
          >
          <input
            id="min_price"
            type="number"
            bind:value={filters.min_price}
            placeholder="$0"
            min="0"
            class="px-4 py-2 rounded-lg bg-(--color-background) border-2 border-transparent focus:border-(--color-primary) outline-none transition-colors font-sans"
          />
        </div>

        <!-- Precio máximo -->
        <div class="flex flex-col">
          <label for="max_price" class="mb-2 font-sans text-sm font-medium"
            >Precio máximo</label
          >
          <input
            id="max_price"
            type="number"
            bind:value={filters.max_price}
            placeholder="$999"
            min="0"
            class="px-4 py-2 rounded-lg bg-(--color-background) border-2 border-transparent focus:border-(--color-primary) outline-none transition-colors font-sans"
          />
        </div>

        <!-- Ordenar -->
        <div class="flex flex-col">
          <label for="sort" class="mb-2 font-sans text-sm font-medium"
            >Ordenar por</label
          >
          <select
            id="sort"
            bind:value={filters.sort}
            class="px-4 py-2 rounded-lg bg-(--color-background) border-2 border-transparent focus:border-(--color-primary) outline-none transition-colors cursor-pointer font-sans"
          >
            <option value="">Seleccionar...</option>
            <option value="price_asc">Precio: menor a mayor</option>
            <option value="price_desc">Precio: mayor a menor</option>
            <option value="newest">Más recientes</option>
            <option value="oldest">Más antiguos</option>
          </select>
        </div>
      </div>

      <!-- Checkbox y botones -->
      <div
        class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
      >
        <!-- <label class="flex items-center cursor-pointer font-sans">
          <input
            type="checkbox"
            bind:checked={filters.available_only}
            class="w-5 h-5 rounded border-2 border-(--color-primary) text-(--color-primary) focus:ring-2 focus:ring-(--color-primary) cursor-pointer"
          />
          <span class="ml-3 font-medium">Solo productos disponibles</span>
        </label> -->

        <div class="flex gap-3">
          <button
            on:click={applyFilters}
            disabled={loading}
            class="secondary-bg-style px-6 py-2 rounded-lg text-white font-sans font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Cargando..." : "Aplicar Filtros"}
          </button>
          <button
            on:click={clearFilters}
            disabled={loading}
            class="dashboard-element-style px-6 py-2 rounded-lg font-sans font-medium hover:opacity-80 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Limpiar
          </button>
        </div>
      </div>
    </div>

    {#if loading}
      <div
        role="status"
        aria-live="polite"
        class="flex flex-wrap justify-center gap-6"
      >
        {#each Array(8) as _}
          <div class="dashboard-element-style animate-pulse w-64">
            <div class="h-40 w-full rounded-xl mb-3 bg-(--color-element)"></div>
            <div class="h-4 w-3/4 rounded mb-2 bg-(--color-element)"></div>
            <div class="h-4 w-1/2 rounded mb-2 bg-(--color-element)"></div>
            <div class="h-8 w-full rounded bg-(--color-element)"></div>
          </div>
        {/each}
      </div>
    {:else if error}
      <div class="dashboard-element-style mx-auto">
        <p class="font-sans">⚠️ {error}</p>
      </div>
    {:else if !products.length}
      <div class="dashboard-element-style mx-auto">
        <p class="font-sans">No hay productos por ahora.</p>
      </div>
    {:else}
      <!-- Cards centradas con flex -->
      <div class="flex flex-wrap justify-center gap-6" aria-live="polite">
        {#each products as p}
          <article
            class="dashboard-element-style w-64 text-left flex flex-col hover:scale-105 transition-transform"
          >
            <img
              src={p.image || "/images/demo/product-1.jpg"}
              alt={p.name}
              class="w-full h-40 object-contain bg-white rounded-xl mb-3"
              loading="lazy"
            />

            <h3 class="font-serif text-lg text-(--color-primary) line-clamp-2">
              {p.name}
            </h3>
            <p class="font-sans text-xs opacity-70 mt-1">SKU: {p.sku}</p>

            <div class="flex items-center justify-between mt-3">
              <span class="font-sans text-sm opacity-80"
                >{p.unit || "Unidad"}</span
              >
              <span class="font-serif text-base">{money(p.min_price)}</span>
            </div>

            <p class="font-sans text-xs opacity-70 mt-1">
              Stock: {p.available_quantity}
            </p>

            <!-- Escalado de precios si existe -->
            {#if p.prices && p.prices.length > 1}
              <details class="mt-2">
                <summary
                  class="cursor-pointer text-sm font-sans underline opacity-80"
                >
                  Ver paquetes/precios
                </summary>
                <ul class="mt-2 space-y-1 text-sm">
                  {#each p.prices as pr}
                    <li class="flex items-center justify-between">
                      <span>{pr.name || `x${pr.quantity}`}</span>
                      <span>{money(pr.price)}</span>
                    </li>
                  {/each}
                </ul>
              </details>
            {/if}

            <!-- Espaciador flexible para empujar botones hacia abajo -->
            <div class="flex-1"></div>

            <!-- Botones fijos al final -->
            <div class="mt-4 space-y-2">
              <a
                href={`/product/${p.id}`}
                class="block w-full px-3 py-2 rounded-lg border border-(--color-primary) text-(--color-primary) hover:bg-(--color-primary) hover:text-white transition text-center"
                aria-label={`Ver detalles de ${p.name}`}
              >
                Ver producto
              </a>

              <button
                class="w-full px-3 py-2 rounded-lg bg-(--color-primary) text-white hover:bg-(--color-primary-dark) transition disabled:opacity-60 disabled:cursor-not-allowed"
                on:click={() => addToCart(p)}
                aria-label={`Agregar ${p.name} al carrito`}
                disabled={addingProductId === p.id}
              >
                {#if addingProductId === p.id}
                  Agregando...
                {:else}
                  Agregar al carrito
                {/if}
              </button>
            </div>
          </article>
        {/each}
      </div>

      {#if meta && meta.last_page > 1}
        <div class="flex items-center justify-center mt-6 gap-4">
          <button
            class="px-4 py-2 rounded-lg bg-(--color-element) hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
            on:click={goPrev}
            disabled={!meta.prev_page_url || loading}
            aria-label="Página anterior"
          >
            « Anterior
          </button>

          <span class="font-sans text-sm opacity-80">
            Página {currentPage} de {meta.last_page}
          </span>

          <button
            class="px-4 py-2 rounded-lg bg-(--color-element) hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
            on:click={goNext}
            disabled={!meta.next_page_url || loading}
            aria-label="Página siguiente"
          >
            Siguiente »
          </button>
        </div>
      {/if}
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