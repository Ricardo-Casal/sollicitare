<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
})

const submitted = ref(false)

function handleSubmit() {
  // TODO: connect to backend or email service
  submitted.value = true
}
</script>

<template>
  <section id="contacto" class="py-24 bg-gray-50">
    <div class="mx-auto max-w-6xl px-6">
      <div class="text-center mb-16">
        <p class="text-gold-500 text-xs font-semibold tracking-[0.2em] uppercase mb-4">Contacto</p>
        <h2 class="font-serif text-4xl font-semibold text-primary-900">Fale connosco</h2>
        <div class="w-10 h-0.5 bg-gold-400 mx-auto mt-6"></div>
        <p class="text-gray-500 mt-6 max-w-xl mx-auto text-sm leading-relaxed">
          Preencha o formulário ou contacte-nos diretamente. Respondemos em menos de 24 horas úteis.
        </p>
      </div>

      <div class="max-w-2xl mx-auto">
        <div v-if="submitted" class="text-center py-16">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 class="font-serif text-2xl text-primary-900 mb-2">Mensagem enviada</h3>
          <p class="text-gray-500 text-sm">Entraremos em contacto brevemente.</p>
        </div>

        <form v-else @submit.prevent="handleSubmit" class="bg-white rounded-sm shadow-sm p-8 space-y-6">
          <div class="grid sm:grid-cols-2 gap-6">
            <div>
              <label class="block text-xs font-medium text-gray-700 uppercase tracking-wide mb-2">Nome *</label>
              <input
                v-model="form.name"
                type="text"
                required
                class="w-full border-b border-gray-300 bg-transparent py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-primary-800 focus:outline-none transition-colors"
                placeholder="O seu nome"
              />
            </div>
            <div>
              <label class="block text-xs font-medium text-gray-700 uppercase tracking-wide mb-2">Email *</label>
              <input
                v-model="form.email"
                type="email"
                required
                class="w-full border-b border-gray-300 bg-transparent py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-primary-800 focus:outline-none transition-colors"
                placeholder="email@exemplo.com"
              />
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-6">
            <div>
              <label class="block text-xs font-medium text-gray-700 uppercase tracking-wide mb-2">Telefone</label>
              <input
                v-model="form.phone"
                type="tel"
                class="w-full border-b border-gray-300 bg-transparent py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-primary-800 focus:outline-none transition-colors"
                placeholder="+351 9XX XXX XXX"
              />
            </div>
            <div>
              <label class="block text-xs font-medium text-gray-700 uppercase tracking-wide mb-2">Assunto</label>
              <select
                v-model="form.subject"
                class="w-full border-b border-gray-300 bg-transparent py-2 text-sm text-gray-700 focus:border-primary-800 focus:outline-none transition-colors"
              >
                <option value="">Selecione um assunto</option>
                <option>Contratos e Escrituras</option>
                <option>Direito Imobiliário</option>
                <option>Heranças e Partilhas</option>
                <option>Registo Civil e Notarial</option>
                <option>Direito das Sociedades</option>
                <option>Outro</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-700 uppercase tracking-wide mb-2">Mensagem *</label>
            <textarea
              v-model="form.message"
              required
              rows="5"
              class="w-full border-b border-gray-300 bg-transparent py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-primary-800 focus:outline-none transition-colors resize-none"
              placeholder="Descreva brevemente a sua situação..."
            ></textarea>
          </div>

          <div class="flex justify-end">
            <button
              type="submit"
              class="px-8 py-3 bg-primary-800 text-white text-sm font-medium tracking-wide rounded hover:bg-primary-900 transition-colors"
            >
              Enviar Mensagem
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
