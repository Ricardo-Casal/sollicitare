<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

const services = computed(() => tm('services.items'))
</script>

<template>
  <section id="servicos" class="py-24 bg-gray-50">
    <div class="mx-auto max-w-6xl px-6">
      <div class="text-center mb-16">
        <p class="text-gold-500 text-xs font-semibold tracking-[0.2em] uppercase mb-4">{{ t('services.label') }}</p>
        <h2 class="font-serif text-4xl font-semibold text-primary-900">{{ t('services.heading') }}</h2>
        <div class="w-10 h-0.5 bg-gold-400 mx-auto mt-6"></div>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="service in services"
          :key="service.title"
          class="bg-white rounded-sm p-8 shadow-sm hover:shadow-md transition-shadow border-t-2 border-transparent hover:border-gold-400 group"
        >
          <span class="text-3xl mb-4 block">{{ service.icon }}</span>
          <h3 class="font-serif text-lg font-semibold text-primary-900 mb-3">{{ service.title }}</h3>
          <p class="text-gray-500 text-sm leading-relaxed">{{ service.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
