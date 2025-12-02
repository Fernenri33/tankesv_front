<script lang="ts">
  import Menu from "../../components/Menu.svelte";

  const stats = [
    { label: "Ingresos (mensual)", value: "$12,450", delta: "+8.2% vs. mes pasado" },
    { label: "Clientes activos", value: "1,284", delta: "+34 nuevos" },
    { label: "Planes activos", value: "5", delta: "3 premium, 2 básicos" },
    { label: "Facturas pendientes", value: "17", delta: "≈ $1,130" }
  ];

  const pagosRecientes = [
    { id: "INV-1041", cliente: "Acme Corp", plan: "Premium", fecha: "2025-11-01", monto: "$199", estado: "Pagado" },
    { id: "INV-1040", cliente: "Lopez Studio", plan: "Básico", fecha: "2025-10-30", monto: "$49", estado: "Pagado" },
    { id: "INV-1039", cliente: "Farmacia El Sol", plan: "Pro", fecha: "2025-10-29", monto: "$99", estado: "Pendiente" },
    { id: "INV-1038", cliente: "TecnoSV", plan: "Premium", fecha: "2025-10-28", monto: "$199", estado: "Fallido" },
    { id: "INV-1037", cliente: "Café Luna", plan: "Básico", fecha: "2025-10-28", monto: "$49", estado: "Pagado" }
  ];

  const planes = [
    { nombre: "Básico", valor: 45 },
    { nombre: "Pro", valor: 30 },
    { nombre: "Premium", valor: 25 }
  ];
  const total = plansTotal(planes);

  function plansTotal(xs: { valor: number }[]) {
    return xs.reduce((a, b) => a + b.valor, 0);
  }

  function dashArray(value: number) {
    const circumference = 2 * Math.PI * 36; // r=36
    const pct = value / total;
    return `${circumference * pct} ${circumference * (1 - pct)}`;
  }
</script>

<!-- 👇 Layout con sidebar + contenido -->
<div class="general-bg-style general-font-style min-h-screen md:flex">
  <!-- LADO: menú -->
  <Menu currentPath="/dashboard" />

  <!-- CONTENIDO: ocupa el resto -->
  <main class="flex-1 px-6 py-8">
    <div class="mx-auto max-w-7xl">
      <header class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 class="font-style-blue text-3xl">Dashboard</h1>
          <p class="opacity-80 mt-1 text-sm">Resumen general de actividad y métricas.</p>
        </div>
        <div class="flex gap-3">
          <button class="rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 hover:bg-black/5 dark:hover:bg-white/5 transition">Exportar</button>
          <button class="rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white px-4 py-2 transition">Nuevo cliente</button>
        </div>
      </header>

      <!-- Tarjetas KPI -->
      <section class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {#each stats as s}
          <div class="dashboard-element-style">
            <p class="text-sm opacity-70">{s.label}</p>
            <div class="mt-2 text-2xl font-semibold">{s.value}</div>
            <p class="text-xs mt-1 text-[var(--color-primary)]">{s.delta}</p>
          </div>
        {/each}
      </section>

      <!-- Grillas principales -->
      <section class="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Tabla pagos -->
        <div class="dashboard-table-style">
          <div class="px-5 py-4 flex items-center justify-between">
            <h2 class="font-style-blue text-xl">Pagos recientes</h2>
            <a href="#" class="text-sm underline opacity-80 hover:opacity-100">Ver todos</a>
          </div>
          <div class="overflow-x-auto">
            <table class="min-w-full text-sm">
              <thead class="text-left">
                <tr class="border-t border-b border-black/5 dark:border-white/10">
                  <th class="px-5 py-3">Factura</th>
                  <th class="px-5 py-3">Cliente</th>
                  <th class="px-5 py-3">Plan</th>
                  <th class="px-5 py-3">Fecha</th>
                  <th class="px-5 py-3">Monto</th>
                  <th class="px-5 py-3">Estado</th>
                </tr>
              </thead>
              <tbody>
                {#each pagosRecientes as p, i}
                  <tr class="{i % 2 ? 'bg-black/[.02] dark:bg-white/[.03]' : ''}">
                    <td class="px-5 py-3 font-medium">{p.id}</td>
                    <td class="px-5 py-3">{p.cliente}</td>
                    <td class="px-5 py-3">{p.plan}</td>
                    <td class="px-5 py-3">{p.fecha}</td>
                    <td class="px-5 py-3">{p.monto}</td>
                    <td class="px-5 py-3">
                      <span class="px-2 py-1 text-xs rounded-full
                        {p.estado === 'Pagado' ? 'bg-green-500/30' : ''}
                        {p.estado === 'Pendiente' ? 'bg-yellow-500/30' : ''}
                        {p.estado === 'Fallido' ? 'bg-red-500/30' : ''}">
                        {p.estado}
                      </span>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Donut de planes -->
        <div class="dashboard-element-style">
          <h2 class="font-style-blue text-xl mb-4">Distribución de planes</h2>

          <div class="flex items-center gap-6">
            <!-- Gráfico donut -->
            <svg viewBox="0 0 100 100" class="w-40 h-40 -rotate-90">
              <circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" class="opacity-20" stroke-width="8" />
              {#each planes as p, idx (p.nombre)}
                <circle
                  cx="50" cy="50" r="36" fill="none" stroke="currentColor" stroke-width="8"
                  stroke-dasharray={dashArray(p.valor)}
                  stroke-dashoffset={planes.slice(0, idx).reduce((acc, it) => acc + (2 * Math.PI * 36) * (it.valor / total), 0)}
                  class="{idx === 0 ? 'opacity-100' : idx === 1 ? 'opacity-70' : 'opacity-50'}"
                />
              {/each}
              <circle cx="50" cy="50" r="24" fill="currentColor" class="opacity-5" />
            </svg>

            <!-- Leyenda -->
            <ul class="flex-1 text-sm">
              {#each planes as p, idx}
                <li class="flex items-center justify-between py-1">
                  <div class="flex items-center gap-2">
                    <span class="inline-block w-3 h-3 rounded
                      {idx === 0 ? 'bg-[var(--color-primary)]' : idx === 1 ? 'bg-[color:oklch(60%_0.15_250)]' : 'bg-[color:oklch(70%_0.12_40)]'}"></span>
                    <span>{p.nombre}</span>
                  </div>
                  <span class="opacity-80">{p.valor}%</span>
                </li>
              {/each}
            </ul>
          </div>
          <p class="text-xs opacity-70 mt-3">Total clientes: {total}</p>
        </div>
      </section>
    </div>
  </main>
</div>

<style>
  :global(html.dark) .shadow {
    box-shadow: 0 10px 30px rgba(0,0,0,.35);
  }
</style>
