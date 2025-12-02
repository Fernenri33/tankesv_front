<script lang="ts">
  // Opcional: marca el link activo
  export let currentPath: string = "";

  // Si quieres personalizar, puedes pasar tus propios items por props.
  export let items: { label: string; href: string }[] = [
    { label: "Home", href: "/dashboard" },
    { label: "Clientes", href: "/clientes" },
    { label: "Planes", href: "/planes" },
    { label: "Pagos", href: "/pagos" },
    { label: "Suscripciones", href: "/subs" },
    { label: "Reportes", href: "/reportes" }
  ];

  const isActive = (href: string) =>
    currentPath === href || (currentPath?.startsWith(href) && href !== "/");
</script>

<aside class="bg-(--color-primary-dark) general-font-style w-64 min-h-screen p-5">
  <h2 class="font-serif text-xl text-(--color-primary-light) mb-4">TankeSV</h2>

  <nav class="space-y-1">
    {#each items as item}
      <a
        href={item.href}
        class="block rounded-lg px-3 py-2 text-(--color-primary-light) hover:text-(--color-primary-light) hover:bg-white/10 transition
               {isActive(item.href) ? 'bg-white/15 text-(--color-primary-light)' : ''}"
      >
        {item.label}
      </a>
    {/each}
  </nav>
</aside>
