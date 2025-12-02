<!-- src/routes/customer/addresses/+page.svelte -->
<script lang="ts">
  import { goto } from '$app/navigation';
  import { invalidateAll } from '$app/navigation';

  export let data;

  const response = data.addressesResponse;

  // Soporta content como array o como paginación con data[]
$: addresses = data.addressesResponse?.content?.data 
  ?? data.addressesResponse?.content 
  ?? [];

  let deletingId: number | null = null;

  async function handleEdit(addressId: number) {
    goto(`/customer/addresses/${addressId}/edit`);
  }

async function handleDelete(addressId: number) {
  if (!confirm('¿Estás seguro de eliminar esta dirección?')) return;

  deletingId = addressId;

  try {
    const res = await fetch(`/api/proxy/userAddresses/${addressId}`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      alert(error.message || 'Error al eliminar la dirección');
      return;
    }

    // Recargar los datos
    await invalidateAll();
  } catch (err) {
    console.error('Error eliminando dirección:', err);
    alert('Error al eliminar la dirección');
  } finally {
    deletingId = null;
  }
}

</script>

<section class="space-y-6 general-font-style">
  <div class="flex items-center justify-between">
    <h2 class="text-2xl font-bold font-style-blue">Mis direcciones</h2>
    
    <a 
      href="/customer/addresses/new" 
      class="px-4 py-2 bg-(--color-primary) text-white rounded-lg hover:opacity-90 transition-opacity text-sm font-semibold"
    >
      + Nueva dirección
    </a>
  </div>

  {#if addresses.length}
    <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {#each addresses as addr (addr.id)}
        <article class="dashboard-element-style space-y-3 hover:shadow-lg transition-shadow relative">
          <header class="flex items-center justify-between pb-2 border-b border-(--color-primary)/10">
            <h3 class="font-semibold text-base text-(--color-primary)">
              {addr.alias || addr.label || 'Dirección'}
            </h3>

            {#if addr.is_default}
              <span class="px-3 py-1 rounded-full text-xs font-semibold bg-(--color-primary) text-white">
                Principal
              </span>
            {/if}
          </header>

          <!-- Línea principal -->
          <p class="text-sm leading-relaxed">
            {addr.street ?? addr.address_line ?? addr.line1 ?? 'Sin calle'}
            {#if addr.ext_number}
              {' '}{addr.ext_number}
            {/if}
            {#if addr.int_number}
              {' '}- Int. {addr.int_number}
            {/if}
          </p>

          <!-- Ciudad / Estado / CP -->
          {#if addr.city || addr.state || addr.zip || addr.postal_code}
            <p class="text-sm text-(--color-font)/70">
              {addr.city}
              {#if addr.city && (addr.state || addr.zip || addr.postal_code)}, {/if}
              {addr.state}
              {#if addr.state && (addr.zip || addr.postal_code)} {' '} {/if}
              {addr.zip ?? addr.postal_code}
            </p>
          {/if}

          <!-- País -->
          {#if addr.country}
            <p class="text-xs text-(--color-font)/50">
              {addr.country}
            </p>
          {/if}

          <!-- place (casa, trabajo, etc) -->
          {#if addr.place}
            <p class="mt-3 pt-2 border-t border-(--color-primary)/10 text-[11px] uppercase tracking-wider text-(--color-primary) font-semibold">
              {addr.place}
            </p>
          {/if}

          <!-- Botones de acción -->
          <div class="flex gap-2 pt-3 border-t border-(--color-primary)/10">
            <!-- <button
              on:click={() => handleEdit(addr.id)}
              class="flex-1 px-3 py-2 text-sm font-medium text-(--color-primary) bg-(--color-primary)/10 rounded-lg hover:bg-(--color-primary)/20 transition-colors"
              disabled={deletingId === addr.id}
            >
              Editar
            </button> -->
            
            <button
              on:click={() => handleDelete(addr.id)}
              class="flex-1 px-3 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors disabled:opacity-50"
              disabled={deletingId === addr.id}
            >
              {deletingId === addr.id ? 'Eliminando...' : 'Eliminar'}
            </button>
          </div>
        </article>
      {/each}
    </div>
  {:else}
    <div class="dashboard-element-style text-center py-8">
      <p class="text-(--color-font)/60 mb-4">
        Aún no tienes direcciones guardadas.
      </p>
      <a 
        href="/customer/addresses/new" 
        class="inline-block px-6 py-2 bg-(--color-primary) text-white rounded-lg hover:opacity-90 transition-opacity text-sm font-semibold"
      >
        Agregar primera dirección
      </a>
    </div>
  {/if}
</section>