<script lang="ts">
  export let form;

  let imagePreview: string = form?.values?.imagen ?? '';

  function handleFileChange(event: Event) {
    const target = event.currentTarget as HTMLInputElement;
    const file = target.files?.[0];

    if (!file) {
      imagePreview = form?.values?.imagen ?? '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      imagePreview = (e.target?.result as string) ?? '';
    };
    reader.readAsDataURL(file);
  }
</script>

<div class="space-y-6 general-font-style max-w-2xl">
  <div>
    <h2 class="font-serif text-2xl text-(--color-primary)">Nuevo producto</h2>
    <p class="text-sm opacity-70">
      Crea un nuevo producto para el catálogo.
    </p>
  </div>

  {#if form?.message}
    <div class="rounded-lg border border-red-400 text-red-600 px-4 py-2 text-sm">
      {form.message}
    </div>
  {/if}

  <!-- 👇 IMPORTANTE: enctype para subir archivos -->
  <form
    method="POST"
    action="?/create"
    enctype="multipart/form-data"
    class="dashboard-element-style space-y-4"
  >
    <!-- NOMBRE -->
    <div>
      <label class="block text-xs font-semibold mb-1">Nombre</label>
      <input
        type="text"
        name="name"
        value={form?.values?.name ?? ''}
        class="w-full px-3 py-2 rounded-lg border border-(--color-element) bg-(--color-background) text-(--color-font) outline-none focus:ring-2 focus:ring-(--color-primary)"
        required
      />
      {#if form?.errors?.name}
        <p class="text-xs text-red-500 mt-1">{form.errors.name[0]}</p>
      {/if}
    </div>

    <!-- SKU -->
    <div>
      <label class="block text-xs font-semibold mb-1">SKU</label>
      <input
        type="text"
        name="sku"
        value={form?.values?.sku ?? ''}
        class="w-full px-3 py-2 rounded-lg border border-(--color-element) bg-(--color-background) text-(--color-font) outline-none focus:ring-2 focus:ring-(--color-primary)"
      />
      {#if form?.errors?.sku}
        <p class="text-xs text-red-500 mt-1">{form.errors.sku[0]}</p>
      {/if}
    </div>

    <!-- DESCRIPCION -->
    <div>
      <label class="block text-xs font-semibold mb-1">Descripción</label>
      <textarea
        rows="3"
        name="description"
        class="w-full px-3 py-2 rounded-lg border border-(--color-element) bg-(--color-background) text-(--color-font) outline-none focus:ring-2 focus:ring-(--color-primary) resize-none"
      >{form?.values?.description ?? ''}</textarea>
      {#if form?.errors?.description}
        <p class="text-xs text-red-500 mt-1">{form.errors.description[0]}</p>
      {/if}
    </div>

    <!-- IMAGEN: archivo + opcional URL -->
    <div class="space-y-3">
      <div>
        <label class="block text-xs font-semibold mb-1">Imagen (subir archivo)</label>
        <input
          type="file"
          name="image_file"
          accept="image/*"
          class="block w-full text-xs text-(--color-font) file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-(--color-element) file:text-(--color-font) hover:file:bg-(--color-primary-light)"
          on:change={handleFileChange}
        />
        {#if form?.errors?.imagen}
          <p class="text-xs text-red-500 mt-1">{form.errors.imagen[0]}</p>
        {/if}
      </div>

      <div>
        <label class="block text-xs font-semibold mb-1">o URL de imagen</label>
        <input
          type="text"
          name="imagen"
          value={form?.values?.imagen ?? ''}
          class="w-full px-3 py-2 rounded-lg border border-(--color-element) bg-(--color-background) text-(--color-font) outline-none focus:ring-2 focus:ring-(--color-primary)"
          placeholder="https://..."
        />
      </div>

      {#if imagePreview}
        <div class="mt-2">
          <p class="text-xs mb-1 opacity-70">Vista previa</p>
          <div class="w-32 h-32 border border-(--color-element) rounded-lg overflow-hidden bg-(--color-background)">
            <img
              src={imagePreview}
              alt="Vista previa de imagen"
              class="w-full h-full object-contain"
            />
          </div>
        </div>
      {/if}
    </div>

    <!-- CANTIDADES -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label class="block text-xs font-semibold mb-1">Cantidad disponible</label>
        <input
          type="number"
          min="0"
          name="available_quantity"
          value={form?.values?.available_quantity ?? 0}
          class="w-full px-3 py-2 rounded-lg border border-(--color-element) bg-(--color-background) text-(--color-font) outline-none focus:ring-2 focus:ring-(--color-primary)"
          required
        />
        {#if form?.errors?.available_quantity}
          <p class="text-xs text-red-500 mt-1">{form.errors.available_quantity[0]}</p>
        {/if}
      </div>

      <div>
        <label class="block text-xs font-semibold mb-1">Cantidad en almacén</label>
        <input
          type="number"
          min="0"
          name="warehouse_quantity"
          value={form?.values?.warehouse_quantity ?? 0}
          class="w-full px-3 py-2 rounded-lg border border-(--color-element) bg-(--color-background) text-(--color-font) outline-none focus:ring-2 focus:ring-(--color-primary)"
          required
        />
        {#if form?.errors?.warehouse_quantity}
          <p class="text-xs text-red-500 mt-1">{form.errors.warehouse_quantity[0]}</p>
        {/if}
      </div>
    </div>

    <!-- UNIDAD / STATUS / COSTO -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label class="block text-xs font-semibold mb-1">Unidad (ID)</label>
        <input
          type="number"
          min="1"
          name="unit_id"
          value={form?.values?.unit_id ?? 1}
          class="w-full px-3 py-2 rounded-lg border border-(--color-element) bg-(--color-background) text-(--color-font) outline-none focus:ring-2 focus:ring-(--color-primary)"
          required
        />
        {#if form?.errors?.unit_id}
          <p class="text-xs text-red-500 mt-1">{form.errors.unit_id[0]}</p>
        {/if}
      </div>

      <div>
        <label class="block text-xs font-semibold mb-1">Estado</label>
        <select
          name="status"
          class="w-full px-3 py-2 rounded-lg border border-(--color-element) bg-(--color-background) text-(--color-font) outline-none focus:ring-2 focus:ring-(--color-primary)"
        >
          <option value="active" selected={form?.values?.status === 'active' || !form?.values?.status}>
            Activo
          </option>
          <option value="inactive" selected={form?.values?.status === 'inactive'}>Inactivo</option>
          <option value="hidden" selected={form?.values?.status === 'hidden'}>Oculto</option>
        </select>
        {#if form?.errors?.status}
          <p class="text-xs text-red-500 mt-1">{form.errors.status[0]}</p>
        {/if}
      </div>

      <div>
        <label class="block text-xs font-semibold mb-1">Costo unitario</label>
        <input
          type="number"
          step="0.01"
          min="0"
          name="unit_cost"
          value={form?.values?.unit_cost ?? ''}
          class="w-full px-3 py-2 rounded-lg border border-(--color-element) bg-(--color-background) text-(--color-font) outline-none focus:ring-2 focus:ring-(--color-primary)"
        />
        {#if form?.errors?.unit_cost}
          <p class="text-xs text-red-500 mt-1">{form.errors.unit_cost[0]}</p>
        {/if}
      </div>
    </div>

    <div class="flex items-center justify-end gap-3 pt-2">
      <a
        href="/admin/products"
        class="px-4 py-2 rounded-xl border border-(--color-element) text-sm hover:bg-(--color-element)"
      >
        Cancelar
      </a>
      <button
        type="submit"
        class="px-4 py-2 rounded-xl bg-(--color-primary) text-white text-sm font-semibold hover:bg-(--color-primary-dark)"
      >
        Crear producto
      </button>
    </div>
  </form>
</div>
