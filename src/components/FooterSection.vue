<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

const services = computed(() => tm('footer.services'))
</script>

<template>
  <footer class="bg-primary-900 py-12">
    <div class="mx-auto max-w-6xl px-6">
      <div class="grid md:grid-cols-3 gap-10 mb-10">
        <div>
          <p class="font-serif text-xl font-semibold text-white mb-3">Sollicitare</p>
          <p class="text-white/50 text-sm leading-relaxed">
            {{ t('footer.tagline') }}<br />
            {{ t('footer.subtitle') }}
          </p>
        </div>

        <div>
          <p class="text-white/30 text-xs uppercase tracking-widest mb-4">{{ t('footer.servicesLabel') }}</p>
          <ul class="space-y-2 text-sm text-white/60">
            <li v-for="service in services" :key="service">{{ service }}</li>
          </ul>
        </div>

        <div>
          <p class="text-white/30 text-xs uppercase tracking-widest mb-4">{{ t('footer.contactLabel') }}</p>
          <ul class="space-y-2 text-sm text-white/60">
            <li>[Morada]</li>
            <li>[Telefone]</li>
            <li>[Email]</li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-white/30 text-xs">
          &copy; {{ new Date().getFullYear() }} Sollicitare. {{ t('footer.rights') }}
        </p>
        <p class="text-white/20 text-xs">
          {{ t('footer.chamber') }} · Nº [placeholder]
        </p>
      </div>
    </div>
  </footer>
</template>
