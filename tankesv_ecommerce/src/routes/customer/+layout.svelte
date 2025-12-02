<!-- src/routes/customer/+layout.svelte -->
<script>
  import Menu from "../../components/CustomerSideBar.svelte";
  import { page } from '$app/stores';
</script>

<svelte:head>
  <title>Cliente | Inicio</title>
</svelte:head>

<main class="general-bg-style min-h-screen flex">
  <!-- Sidebar -->
  <aside class="w-64 border-r">
    <!-- currentPath dinámico según la URL -->
    <Menu currentPath={$page.url.pathname} />
  </aside>

  <!-- Contenido de cada página hija (/customer, /customer/cart, etc.) -->
  <section class="flex-1 p-6">
    <slot />
  </section>
</main>
