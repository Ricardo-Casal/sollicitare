<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<template>
  <section id="sobre" class="py-24 bg-white">
    <div class="mx-auto max-w-6xl px-6">
      <div class="grid md:grid-cols-2 gap-16 items-center">

        <!-- Photo placeholder -->
        <div class="relative">
          <div class="aspect-[3/4] max-w-sm mx-auto bg-primary-100 rounded-sm overflow-hidden">
            <div class="w-full h-full flex items-center justify-center text-primary-300">
              <svg class="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
              </svg>
            </div>
          </div>
          <!-- Decorative element -->
          <div class="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-gold-400 rounded-sm -z-10 hidden md:block"></div>
        </div>

        <!-- Text -->
        <div>
          <p class="text-gold-500 text-xs font-semibold tracking-[0.2em] uppercase mb-4">{{ t('about.label') }}</p>
          <h2 class="font-serif text-4xl font-semibold text-primary-900 leading-tight mb-6" style="white-space: pre-line">
            {{ t('about.heading') }}
          </h2>
          <div class="w-10 h-0.5 bg-gold-400 mb-8"></div>

          <div class="space-y-4 text-gray-600 leading-relaxed">
            <p>{{ t('about.p1') }}</p>
            <p>{{ t('about.p2') }}</p>
            <p>{{ t('about.p3') }}</p>
          </div>

          <div class="mt-10 grid grid-cols-3 gap-6">
            <div class="text-center">
              <p class="font-serif text-3xl font-semibold text-primary-800">+XX</p>
              <p class="text-xs text-gray-500 mt-1 uppercase tracking-wide" style="white-space: pre-line">{{ t('about.statsExp') }}</p>
            </div>
            <div class="text-center border-x border-gray-100">
              <p class="font-serif text-3xl font-semibold text-primary-800">+XXX</p>
              <p class="text-xs text-gray-500 mt-1 uppercase tracking-wide" style="white-space: pre-line">{{ t('about.statsCases') }}</p>
            </div>
            <div class="text-center">
              <p class="font-serif text-3xl font-semibold text-primary-800">100%</p>
              <p class="text-xs text-gray-500 mt-1 uppercase tracking-wide" style="white-space: pre-line">{{ t('about.statsDedication') }}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
