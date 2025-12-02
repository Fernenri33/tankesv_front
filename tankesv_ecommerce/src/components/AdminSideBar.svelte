<script lang="ts">
  import { STORE_NAME } from '$lib/config';
  export let currentPath: string = "";

  export let items: { label: string; href: string }[] = [
    { label: "Inicio", href: "/admin" },
    { label: "Productos", href: "/admin/products" },
    { label: "Precios", href: "/admin/prices" },
    { label: "Descuentos", href: "/admin/discounts" },
    { label: "Órdenes", href: "/admin/orders" },
    { label: "Clientes", href: "/admin/customers" }
  ];

  const isActive = (href: string) =>
    currentPath === href || (currentPath?.startsWith(href) && href !== "/");
</script>

<aside
  class="fixed inset-y-0 left-0 w-64 bg-(--color-primary-dark) general-font-style p-5 flex flex-col"
>
  <h2 class="font-serif text-xl text-(--color-primary-light) mb-4">{STORE_NAME} Admin</h2>

  <nav class="space-y-1 flex-1">
    {#each items as item}
      <a
        href={item.href}
        class="block rounded-lg px-3 py-2 text-(--color-primary-light)
               hover:text-(--color-primary-light) hover:bg-white/10 transition
               {isActive(item.href) ? 'bg-white/15 text-(--color-primary-light)' : ''}"
      >
        {item.label}
      </a>
    {/each}
  </nav>
</aside>
