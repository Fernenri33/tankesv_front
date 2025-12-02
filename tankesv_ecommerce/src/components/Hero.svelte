<script lang="ts">
  export let title: string = 'Título del Hero';
  export let subtitle: string = '';
  export let ctaText: string = '';
  export let ctaLink: string = '';
  export let image: string = '';
  export let reverse: boolean = false;
</script>

<section class="general-bg-style text-(--color-font) py-12 sm:py-20">
  <div
    class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-12"
    class:md:flex-row-reverse={reverse}
  >
    <!-- Texto -->
    <div class="flex-1 text-center md:text-left space-y-5 max-w-md mx-auto md:mx-0">
      <h1 class="font-style-blue text-3xl sm:text-5xl leading-tight">{title}</h1>

      {#if subtitle}
        <p class="font-sans text-base sm:text-lg opacity-80">{subtitle}</p>
      {/if}

      <slot name="extra" />

      {#if ctaText && ctaLink}
        <div class="pt-4">
          <a
            href={ctaLink}
            class="inline-block px-6 py-3 rounded-lg bg-(--color-primary) text-white font-sans text-sm hover:bg-(--color-primary-dark) transition"
            aria-label={ctaText}
            title={ctaText}
          >
            {ctaText}
          </a>
        </div>
      {/if}
    </div>

    <!-- Imagen agrandada -->
    {#if image}
      <div class="flex-1 flex justify-center md:justify-end">
        <div
          class="rounded-2xl bg-(--color-element) p-8 shadow-md max-w-xl w-full"
        >
          <img
            src={image}
            alt={title}
            class="w-full h-auto object-contain rounded-lg"
            loading="lazy"
          />
        </div>
      </div>
    {/if}
  </div>
</section>
