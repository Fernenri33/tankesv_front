<script>
  import Navbar from "../components/Navbar.svelte";
  import Footer from "../components/Footer.svelte";
  let features = [
    {
      title: "Rápido",
      description: "Optimizado para máximo rendimiento",
      icon: "⚡",
    },
    {
      title: "Moderno",
      description: "Tecnologías de última generación",
      icon: "🚀",
    },
    {
      title: "Seguro",
      description: "Protección de datos garantizada",
      icon: "🔒",
    },
  ];

  let email = "";

  function handleSubmit() {
    alert(`Gracias por suscribirte: ${email}`);
    email = "";
  }
</script>

<!-- Hero Section -->
<div class="min-h-screen general-bg-style">

  <Navbar />

  <!-- Hero Content -->
  <div
    class="container mx-auto px-6 py-20 text-center max-w-3xl general-font-style"
  >
    <h1 class="text-5xl md:text-6xl font-bold mb-6 text-(--color-font)">
      Bienvenido a tu
      <span class="font-style-blue">Nueva Experiencia</span>
    </h1>
    <p class="text-xl general-font-style mb-8">
      Descubre una forma diferente de hacer las cosas. Simple, rápido y
      efectivo.
    </p>
    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      <button
        class="bg-(--color-primary) text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-(--color-primary-dark) transition shadow-lg"
      >
        Empezar Ahora
      </button>
      <button
        class="bg-transparent text-(--color-primary) px-8 py-3 rounded-lg text-lg font-semibold border-2 border-(--color-primary) hover:bg-(--color-primary-light) transition"
      >
        Ver Demo
      </button>
    </div>
  </div>
</div>

<!-- Features Section -->
<div class="py-20 general-bg-style">
  <div class="container mx-auto px-6">
    <h2 class="text-4xl font-bold text-center font-style-blue mb-16">
      ¿Por qué elegirnos?
    </h2>
    <div class="grid md:grid-cols-3 gap-8">
      {#each features as feature}
        <div
          class="bg-(--color-background) p-8 rounded-xl hover:shadow-xl transition transform hover:-translate-y-1 general-font-style border border-(--color-primary-light)"
        >
          <div class="text-5xl mb-4">{feature.icon}</div>
          <h3 class="text-2xl font-bold font-style-blue mb-3">
            {feature.title}
          </h3>
          <p class="general-font-style">{feature.description}</p>
        </div>
      {/each}
    </div>
  </div>
</div>

<!-- Stats Section -->
<div class="py-20 bg-(--color-primary) text-white">
  <div class="container mx-auto px-6">
    <div class="grid md:grid-cols-3 gap-8 text-center">
      <div>
        <div class="text-5xl font-bold mb-2">10K+</div>
        <div class="text-(--color-primary-light)">Usuarios Activos</div>
      </div>
      <div>
        <div class="text-5xl font-bold mb-2">99%</div>
        <div class="text-(--color-primary-light)">Satisfacción</div>
      </div>
      <div>
        <div class="text-5xl font-bold mb-2">24/7</div>
        <div class="text-(--color-primary-light)">Soporte</div>
      </div>
    </div>
  </div>
</div>

<!-- Newsletter Section -->
<div class="py-20 general-bg-style">
  <div class="container mx-auto px-6 max-w-2xl text-center">
    <h2 class="text-4xl font-bold font-style-blue mb-4">
      Mantente Actualizado
    </h2>
    <p class="general-font-style mb-8">
      Suscríbete a nuestro newsletter y recibe las últimas novedades
    </p>
    <form
      on:submit|preventDefault={handleSubmit}
      class="flex flex-col sm:flex-row gap-4"
    >
      <input
        type="email"
        bind:value={email}
        placeholder="tu@email.com"
        required
        class="flex-1 px-6 py-3 rounded-lg border-2 border-(--color-primary-light) focus:border-(--color-primary) focus:outline-none general-font-style"
      />
      <button
        type="submit"
        class="bg-(--color-primary) text-white px-8 py-3 rounded-lg font-semibold hover:bg-(--color-primary-dark) transition"
      >
        Suscribirse
      </button>
    </form>
  </div>
</div>
<Footer />