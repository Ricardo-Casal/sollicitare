<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary-900">
    <!-- Background pattern -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute inset-0" style="background-image: repeating-linear-gradient(45deg, #d4af37 0, #d4af37 1px, transparent 0, transparent 50%); background-size: 20px 20px;"></div>
    </div>

    <!-- Gradient overlay -->
    <div class="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900/90"></div>

    <div class="relative z-10 text-center px-6 max-w-4xl mx-auto">
      <p class="text-gold-400 text-sm font-medium tracking-[0.25em] uppercase mb-6">{{ t('hero.tagline') }}</p>

      <h1 class="font-serif text-5xl md:text-7xl font-semibold text-white leading-tight mb-6">
        {{ t('hero.name') }}
      </h1>

      <div class="w-16 h-0.5 bg-gold-400 mx-auto mb-8"></div>

      <p class="text-white/70 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-12">
        {{ t('hero.subtitle') }}<br class="hidden md:block" />
        {{ t('hero.subtitle2') }}
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href="#contacto"
          class="px-8 py-3 bg-gold-400 text-primary-900 font-semibold text-sm tracking-wide rounded hover:bg-gold-500 transition-colors"
        >
          {{ t('hero.cta') }}
        </a>
        <a
          href="#servicos"
          class="px-8 py-3 border border-white/40 text-white text-sm tracking-wide rounded hover:border-white/80 transition-colors"
        >
          {{ t('hero.ctaServices') }}
        </a>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
      <span class="text-xs tracking-widest uppercase">{{ t('hero.scroll') }}</span>
      <svg class="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </section>
</template>
