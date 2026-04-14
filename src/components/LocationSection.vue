<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<template>
  <section id="localizacao" class="py-24 bg-white">
    <div class="mx-auto max-w-6xl px-6">
      <div class="text-center mb-16">
        <p class="text-gold-500 text-xs font-semibold tracking-[0.2em] uppercase mb-4">{{ t('location.label') }}</p>
        <h2 class="font-serif text-4xl font-semibold text-primary-900">{{ t('location.heading') }}</h2>
        <div class="w-10 h-0.5 bg-gold-400 mx-auto mt-6"></div>
      </div>

      <div class="grid md:grid-cols-2 gap-12 items-start">
        <!-- Map placeholder -->
        <div class="aspect-video md:aspect-square bg-gray-100 rounded-sm overflow-hidden flex items-center justify-center">
          <div class="text-center text-gray-400">
            <svg class="w-12 h-12 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p class="text-sm">{{ t('location.mapPlaceholder') }}</p>
          </div>
        </div>

        <!-- Info -->
        <div class="space-y-8">
          <div>
            <h3 class="font-serif text-xl font-semibold text-primary-900 mb-4">{{ t('location.officeTitle') }}</h3>
            <div class="space-y-3 text-gray-600">
              <div class="flex items-start gap-3">
                <svg class="w-5 h-5 text-gold-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>[Morada completa, cidade, código postal]</span>
              </div>
              <div class="flex items-center gap-3">
                <svg class="w-5 h-5 text-gold-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>[Telefone]</span>
              </div>
              <div class="flex items-center gap-3">
                <svg class="w-5 h-5 text-gold-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>[Email]</span>
              </div>
            </div>
          </div>

          <div>
            <h3 class="font-serif text-xl font-semibold text-primary-900 mb-4">{{ t('location.hoursTitle') }}</h3>
            <div class="space-y-2 text-sm text-gray-600">
              <div class="flex justify-between">
                <span>{{ t('location.weekdays') }}</span>
                <span class="font-medium text-primary-800">09:00 – 18:00</span>
              </div>
              <div class="flex justify-between">
                <span>{{ t('location.saturday') }}</span>
                <span class="font-medium text-primary-800">{{ t('location.byAppointment') }}</span>
              </div>
              <div class="flex justify-between">
                <span>{{ t('location.sunday') }}</span>
                <span class="text-gray-400">{{ t('location.closed') }}</span>
              </div>
            </div>
          </div>

          <a
            href="#contacto"
            class="inline-block px-6 py-3 bg-primary-800 text-white text-sm font-medium rounded hover:bg-primary-900 transition-colors"
          >
            {{ t('location.cta') }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
