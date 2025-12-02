<script lang="ts">
  import { goto } from '$app/navigation';

  // Campos alineados con la tabla user_addresses
  let form = {
    line1: '',          // Dirección principal
    line2: '',          // Referencia / complemento
    city: '',
    state: '',
    postal_code: '',
    country: 'El Salvador'
  };

  let loading = false;
  let errorMessage = '';

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    loading = true;
    errorMessage = '';

    try {
      const res = await fetch('/api/proxy/userAddresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        errorMessage = data.message || 'Error al guardar la dirección';
        return;
      }

      goto('/customer/addresses');
    } catch (err) {
      console.error(err);
      errorMessage = 'Error de conexión';
    } finally {
      loading = false;
    }
  }
</script>

<section class="general-font-style max-w-3xl mx-auto space-y-6">
  <div class="flex items-center justify-between gap-4">
    <div>
      <h2 class="text-2xl font-bold font-style-blue">Nueva dirección</h2>
      <p class="text-sm text-(--color-font)/70 mt-1">
        Agrega una dirección para tus pedidos y envíos.
      </p>
    </div>

    <a
      href="/customer/addresses"
      class="text-sm font-semibold text-(--color-primary) hover:text-(--color-primary-dark)"
    >
      ← Volver a mis direcciones
    </a>
  </div>

  <form
    on:submit|preventDefault={handleSubmit}
    class="dashboard-element-style space-y-5"
  >
    {#if errorMessage}
      <div class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
        {errorMessage}
      </div>
    {/if}

    <!-- Dirección principal -->
    <div class="space-y-1.5">
      <label class="block text-sm font-medium text-(--color-font)">
        Dirección
      </label>
      <input
        class="input-style w-full"
        placeholder="Calle, número, colonia..."
        bind:value={form.line1}
        required
      />
      <p class="text-xs text-(--color-font)/60">
        Escribe la dirección completa donde recibirás tus pedidos.
      </p>
    </div>

    <!-- Complemento / referencia -->
    <div class="space-y-1.5">
      <label class="block text-sm font-medium text-(--color-font)">
        Referencias (opcional)
      </label>
      <input
        class="input-style w-full"
        placeholder="Apartamento, punto de referencia, etc."
        bind:value={form.line2}
      />
    </div>

    <!-- Ciudad / Estado / CP -->
    <div class="grid gap-4 md:grid-cols-3">
      <div class="space-y-1.5">
        <label class="block text-sm font-medium text-(--color-font)">
          Ciudad
        </label>
        <input
          class="input-style w-full"
          placeholder="Ciudad"
          bind:value={form.city}
          required
        />
      </div>

      <div class="space-y-1.5">
        <label class="block text-sm font-medium text-(--color-font)">
          Estado / Departamento
        </label>
        <input
          class="input-style w-full"
          placeholder="Estado o departamento"
          bind:value={form.state}
        />
      </div>

      <div class="space-y-1.5">
        <label class="block text-sm font-medium text-(--color-font)">
          Código postal
        </label>
        <input
          class="input-style w-full"
          placeholder="CP"
          bind:value={form.postal_code}
        />
      </div>
    </div>

    <!-- País -->
    <div class="space-y-1.5">
      <label class="block text-sm font-medium text-(--color-font)">
        País
      </label>
      <input
        class="input-style w-full"
        placeholder="País"
        bind:value={form.country}
      />
    </div>

    <div class="flex items-center justify-end gap-3 pt-2">
      <a
        href="/customer/addresses"
        class="px-4 py-2 text-sm font-medium rounded-lg border border-(--color-primary)/30 text-(--color-primary) hover:bg-(--color-primary)/5 transition"
      >
        Cancelar
      </a>

      <button
        type="submit"
        class="px-5 py-2.5 text-sm font-semibold rounded-lg bg-(--color-primary) text-white hover:bg-(--color-primary-dark) transition disabled:opacity-60"
        disabled={loading}
      >
        {loading ? 'Guardando...' : 'Guardar dirección'}
      </button>
    </div>
  </form>
</section>
