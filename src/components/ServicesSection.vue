<script setup>
const services = [
  {
    icon: '📋',
    title: 'Contratos e Escrituras',
    description: 'Elaboração, análise e autenticação de contratos de compra e venda, arrendamento, promessa e outros documentos particulares.',
  },
  {
    icon: '🏠',
    title: 'Direito Imobiliário',
    description: 'Acompanhamento em transações imobiliárias, licenciamentos e processos de registo predial.',
  },
  {
    icon: '📜',
    title: 'Heranças e Partilhas',
    description: 'Habilitação de herdeiros, inventários, partilhas extrajudiciais e gestão de sucessões.',
  },
  {
    icon: '👤',
    title: 'Registo Civil e Notarial',
    description: 'Reconhecimentos, autenticações, procurações, testamentos e todos os atos de natureza notarial.',
  },
  {
    icon: '🏢',
    title: 'Direito das Sociedades',
    description: 'Constituição de empresas, alterações estatutárias, dissolução e liquidação de sociedades.',
  },
  {
    icon: '⚖️',
    title: 'Apoio Jurídico Geral',
    description: 'Aconselhamento e apoio em diversas áreas do direito civil, identificando a melhor solução para cada situação.',
  },
]
</script>

<template>
  <section id="servicos" class="py-24 bg-gray-50">
    <div class="mx-auto max-w-6xl px-6">
      <div class="text-center mb-16">
        <p class="text-gold-500 text-xs font-semibold tracking-[0.2em] uppercase mb-4">Serviços</p>
        <h2 class="font-serif text-4xl font-semibold text-primary-900">O que posso fazer por si</h2>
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
