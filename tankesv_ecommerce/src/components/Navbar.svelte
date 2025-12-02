<script>
  import { goto } from "$app/navigation";
  import MiniCart from "../components/MiniCart.svelte";
  import { STORE_NAME } from "$lib/config";

  let isOpen = false; // menú mobile
  let search = "";

  function handleSearch(e) {
    if (e) e.preventDefault();
    const q = search.trim();
    if (!q) return;

    goto(`/catalog?q=${encodeURIComponent(q)}`);
    isOpen = false;
  }
</script>

<nav class="general-bg-style text-(--color-font) shadow-md sticky top-0 z-50">
  <div
    class="relative max-w-7xl mx-auto px-6 py-4 flex justify-between items-center gap-6"
  >
    <!-- Logo -->
    <a
      href="/"
      class="font-style-blue text-2xl tracking-wide whitespace-nowrap"
    >
      {STORE_NAME}<span class="text-(--color-font)">Shop</span>
    </a>

    <!-- Search bar (desktop) -->
    <form
      on:submit|preventDefault={handleSearch}
      class="hidden md:flex flex-1 max-w-md relative"
    >
      <input
        type="text"
        bind:value={search}
        placeholder="Buscar productos..."
        class="w-full rounded-full px-4 py-2 pr-10 text-sm font-sans bg-(--color-element) focus:outline-none focus:ring-2 focus:ring-(--color-primary)"
      />
      <button
        type="submit"
        class="absolute right-3 top-2 text-(--color-primary-dark)"
        aria-label="Buscar productos"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M21 21l-4.35-4.35M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z"
          />
        </svg>
      </button>
    </form>

    <!-- Links - desktop -->
    <div class="hidden md:flex space-x-8 font-sans text-sm items-center">
      <a
        href="/"
        class="hover:text-(--color-primary-dark) transition-colors"
        >Inicio</a
      >
      <a
        href="/catalog"
        class="hover:text-(--color-primary-dark) transition-colors">Tienda</a
      >
      <a
        href="/customer"
        class="hover:text-(--color-primary-dark) transition-colors">Usuario</a
      >
      <!-- <a
        href="/contact"
        class="hover:text-(--color-primary-dark) transition-colors">Contacto</a
      > -->
    </div>

    <!-- CTA + menu mobile -->
    <div class="flex items-center space-x-4">
      <!-- Aquí va el carrito como componente -->
      <MiniCart />

      <!-- Botón hamburguesa (mobile) -->
      <button
        type="button"
        class="text-(--color-primary-dark) md:hidden"
        aria-label="Abrir menú de navegación"
        title="Abrir menú"
        on:click={() => (isOpen = !isOpen)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
    </div>
  </div>

  <!-- Mobile menu -->
  {#if isOpen}
    <div
      class="md:hidden bg-(--color-element) backdrop-blur-md px-6 py-4 space-y-3 font-sans"
    >
      <form
        on:submit|preventDefault={handleSearch}
        class="flex items-center bg-(--color-background) rounded-full px-3 py-2"
      >
        <input
          type="text"
          bind:value={search}
          placeholder="Buscar..."
          class="flex-1 text-sm bg-transparent focus:outline-none"
        />
        <button
          type="submit"
          class="text-(--color-primary-dark)"
          aria-label="Buscar productos"
          title="Buscar"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-4.35-4.35M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z"
            />
          </svg>
        </button>
      </form>

      <a href="/shop" class="block hover:text-(--color-primary-dark)">Tienda</a>
      <a href="/categories" class="block hover:text-(--color-primary-dark)"
        >Categorías</a
      >
      <a href="/about" class="block hover:text-(--color-primary-dark)"
        >Nosotros</a
      >
      <a href="/contact" class="block hover:text-(--color-primary-dark)"
        >Contacto</a
      >
    </div>
  {/if}
</nav>
