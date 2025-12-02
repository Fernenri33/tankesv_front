<script>
  import Navbar from "../components/Navbar.svelte";
  import Footer from "../components/Footer.svelte";
  import Hero from "../components/Hero.svelte";
  import Categories from "../components/Categories.svelte";
</script>

<svelte:head>
  <title>Seque | Productos Alimenticios para Restaurantes</title>
  <meta
    name="description"
    content="Seque — Distribuidor especializado en productos alimenticios para restaurantes. Carnes, lácteos, despensa, bebidas y más al mayoreo."
  />
</svelte:head>

<main class="general-bg-style">
  <Navbar />

  <!-- HERO PRINCIPAL -->
  <Hero
    title="Bienvenido a Seque"
    subtitle="Proveedor mayorista de alimentos para restaurantes, hoteles y negocios foodservice. Productos de calidad, entregas confiables y precios competitivos."
    ctaText="Explorar catálogo"
    ctaLink="/catalog"
    image="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=489&fit=crop"
  />

  <!-- LÍNEAS DE PRODUCTOS -->
  <section class="max-w-6xl mx-auto px-6 py-16 space-y-10">
    <header class="space-y-4 text-center">
      <h2 class="text-3xl md:text-4xl font-serif text-(--color-primary)">
        Todo lo que tu negocio necesita en un solo lugar
      </h2>

      <p class="text-(--color-font) max-w-3xl mx-auto general-font-style">
        En Seque encontrarás un amplio surtido de productos alimenticios para tu restaurante, 
        hotel o servicio de catering: carnes frescas y congeladas, lácteos, aceites, granos, 
        bebidas, desechables y más. Compra al mayoreo con la calidad que tu cocina merece.
      </p>
    </header>

    <div class="grid gap-8 md:grid-cols-3">
      <!-- Card 1 -->
      <article
        class="bg-(--color-element) rounded-xl shadow-lg overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-xl transition"
      >
        <img
          src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=300&fit=crop"
          alt="Carnes y proteínas para restaurantes"
          class="w-full h-52 object-cover"
        />
        <div class="p-6 space-y-3 flex-1 flex flex-col">
          <h3 class="font-semibold text-lg text-(--color-font)">
            Carnes y proteínas
          </h3>
          <p class="text-sm text-(--color-font)">
            Res, cerdo, pollo y mariscos frescos y congelados. Cortes premium y opciones 
            económicas para todo tipo de menú. Calidad garantizada en cada entrega.
          </p>
          <a
            href="/catalog"
            class="mt-auto text-sm font-semibold text-(--color-primary) hover:text-(--color-primary-dark)"
          >
            Ver carnes y proteínas →
          </a>
        </div>
      </article>

      <!-- Card 2 -->
      <article
        class="bg-(--color-element) rounded-xl shadow-lg overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-xl transition"
      >
        <img
          src="https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&h=300&fit=crop"
          alt="Lácteos y refrigerados"
          class="w-full h-52 object-cover"
        />
        <div class="p-6 space-y-3 flex-1 flex flex-col">
          <h3 class="font-semibold text-lg text-(--color-font)">
            Lácteos y refrigerados
          </h3>
          <p class="text-sm text-(--color-font)">
            Quesos nacionales e importados, cremas, mantequillas, yogurt y huevos. 
            Productos lácteos de las mejores marcas en presentaciones institucionales.
          </p>
          <a
            href="/catalog"
            class="mt-auto text-sm font-semibold text-(--color-primary) hover:text-(--color-primary-dark)"
          >
            Ver lácteos →
          </a>
        </div>
      </article>

      <!-- Card 3 -->
      <article
        class="bg-(--color-element) rounded-xl shadow-lg overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-xl transition"
      >
        <img
          src="https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop"
          alt="Despensa y abarrotes"
          class="w-full h-52 object-cover"
        />
        <div class="p-6 space-y-3 flex-1 flex flex-col">
          <h3 class="font-semibold text-lg text-(--color-font)">
            Despensa y abarrotes
          </h3>
          <p class="text-sm text-(--color-font)">
            Aceites, harinas, arroz, pastas, enlatados, salsas y condimentos. 
            Todo lo necesario para abastecer tu cocina con productos de larga duración.
          </p>
          <a
            href="/catalog"
            class="mt-auto text-sm font-semibold text-(--color-primary) hover:text-(--color-primary-dark)"
          >
            Ver despensa →
          </a>
        </div>
      </article>
    </div>
  </section>

  <!-- CATEGORÍAS DEL CATÁLOGO -->
  <section class="max-w-6xl mx-auto px-6 pb-10">
    <h2 class="text-2xl md:text-3xl font-serif text-(--color-primary) text-center mb-6">
      Explora el catálogo por categoría
    </h2>
    <Categories />
  </section>

  <!-- MARCAS QUE MANEJAMOS -->
  <section class="max-w-6xl mx-auto px-6 py-16 space-y-8">
    <header class="space-y-3 text-center">
      <h2 class="text-3xl font-serif text-(--color-primary)">
        Marcas de confianza
      </h2>
      <p class="text-(--color-font) max-w-3xl mx-auto">
        Trabajamos con proveedores nacionales e internacionales reconocidos por su calidad 
        y consistencia en el sector foodservice.
      </p>
    </header>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
      <div class="flex items-center justify-center">
        <div class="bg-(--color-element) rounded-lg px-4 py-3 shadow-md w-full flex items-center justify-center">
          <span class="text-xl font-bold text-(--color-font) opacity-80 hover:opacity-100 transition">
            Tyson Foods
          </span>
        </div>
      </div>
      <div class="flex items-center justify-center">
        <div class="bg-(--color-element) rounded-lg px-4 py-3 shadow-md w-full flex items-center justify-center">
          <span class="text-xl font-bold text-(--color-font) opacity-80 hover:opacity-100 transition">
            Kraft Heinz
          </span>
        </div>
      </div>
      <div class="flex items-center justify-center">
        <div class="bg-(--color-element) rounded-lg px-4 py-3 shadow-md w-full flex items-center justify-center">
          <span class="text-xl font-bold text-(--color-font) opacity-80 hover:opacity-100 transition">
            Sysco
          </span>
        </div>
      </div>
      <div class="flex items-center justify-center">
        <div class="bg-(--color-element) rounded-lg px-4 py-3 shadow-md w-full flex items-center justify-center">
          <span class="text-xl font-bold text-(--color-font) opacity-80 hover:opacity-100 transition">
            Unilever Food
          </span>
        </div>
      </div>
    </div>
  </section>

  <!-- BENEFICIOS PARA RESTAURANTES -->
  <section class="max-w-6xl mx-auto px-6 py-16 space-y-10">
    <h2 class="text-3xl font-serif text-(--color-primary) text-center">
      Pensado para tu operación diaria
    </h2>

    <div class="grid gap-6 md:grid-cols-3">
      <div
        class="bg-(--color-element) rounded-xl p-6 shadow-md hover:-translate-y-1 hover:shadow-xl transition"
      >
        <h3 class="font-semibold mb-2 text-(--color-font)">Precios al mayoreo</h3>
        <p class="text-sm text-(--color-font)">
          Comprando volumen reduces costos significativamente. Ofrecemos descuentos 
          progresivos y ofertas exclusivas para clientes frecuentes del sector restaurantero.
        </p>
      </div>

      <div
        class="bg-(--color-element) rounded-xl p-6 shadow-md hover:-translate-y-1 hover:shadow-xl transition"
      >
        <h3 class="font-semibold mb-2 text-(--color-font)">Entregas programadas</h3>
        <p class="text-sm text-(--color-font)">
          Agenda entregas semanales o quincenales según tus necesidades. Nuestro equipo 
          logístico garantiza que tus productos lleguen frescos y a tiempo.
        </p>
      </div>

      <div
        class="bg-(--color-element) rounded-xl p-6 shadow-md hover:-translate-y-1 hover:shadow-xl transition"
      >
        <h3 class="font-semibold mb-2 text-(--color-font)">Asesoría personalizada</h3>
        <p class="text-sm text-(--color-font)">
          Nuestros asesores te ayudan a optimizar tu inventario, encontrar alternativas 
          rentables y descubrir productos nuevos para tu menú.
        </p>
      </div>
    </div>
  </section>

  <!-- CÓMO ENCONTRAR TU PRODUCTO -->
  <section class="max-w-6xl mx-auto px-6 pb-20">
    <div class="bg-(--color-element) rounded-xl p-8 md:p-10 shadow-lg space-y-5">
      <h2 class="text-3xl font-serif text-(--color-primary)">
        ¿Necesitas ayuda para armar tu pedido?
      </h2>

      <p class="text-(--color-font)">
        Nuestro catálogo está organizado por categorías para que encuentres fácilmente 
        lo que buscas. En cada producto verás:
      </p>

      <ul class="list-disc list-inside text-(--color-font) space-y-1">
        <li>Presentación y peso (cajas, sacos, cubetas, piezas individuales).</li>
        <li>Código SKU para reordenar rápidamente.</li>
        <li>Precio unitario y precio por caja o bulto.</li>
        <li>Disponibilidad en almacén actualizada diariamente.</li>
      </ul>

      <p class="text-(--color-font)">
        Si estás abriendo un nuevo restaurante o necesitas cotizar para un evento especial, 
        contáctanos directamente y te armamos una propuesta personalizada.
      </p>

      <a
        href="/catalog"
        class="inline-flex items-center mt-3 px-6 py-3 rounded bg-(--color-primary) text-white text-sm font-semibold hover:bg-(--color-primary-dark) transition"
      >
        Ir al catálogo completo
      </a>
    </div>
  </section>

  <Footer />
</main>