<script>
    import Navbar from "../../../components/Navbar.svelte";
    import Footer from "../../../components/Footer.svelte";
    import Product from "../../../components/SingleProduct.svelte";

    export let params;
    const id = params.id;
</script>

<svelte:head>
    <title>Producto</title>
    <meta
        name="description"
        content=""
    />
</svelte:head>

<main class="general-bg-style">
    <Navbar />
    <Product id={id} />
    <Footer />
</main>
