<script>
  import Navbar from "../../components/Navbar.svelte";
  import Footer from "../../components/Footer.svelte";
  import Cart from "../../components/Cart.svelte";
</script>

<svelte:head>
  <title>Tienda | Inicio</title>
  <meta name="description" content="Ecommerce en Svelte con el estilo Tankesv. Rápido, moderno y listo para crecer." />
</svelte:head>

<main class="general-bg-style">
  <Navbar />
  <Cart />
  <Footer />
</main>