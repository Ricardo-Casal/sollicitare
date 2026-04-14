<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const menuOpen = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 40
}

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

const links = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Percurso', href: '#percurso' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'Contacto', href: '#contacto' },
]
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5',
    ]"
  >
    <div class="mx-auto max-w-6xl px-6 flex items-center justify-between">
      <a href="#" class="font-serif text-xl font-semibold tracking-wide" :class="scrolled ? 'text-primary-800' : 'text-white'">
        Sollicitare
      </a>

      <!-- Desktop nav -->
      <nav class="hidden md:flex items-center gap-8">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          :class="[
            'text-sm font-medium tracking-wide transition-colors hover:text-gold-400',
            scrolled ? 'text-gray-700' : 'text-white/90',
          ]"
        >
          {{ link.label }}
        </a>
        <a
          href="#contacto"
          :class="[
            'text-sm font-medium px-4 py-2 rounded border transition-colors',
            scrolled
              ? 'border-primary-800 text-primary-800 hover:bg-primary-800 hover:text-white'
              : 'border-white text-white hover:bg-white hover:text-primary-800',
          ]"
        >
          Marcar Consulta
        </a>
      </nav>

      <!-- Mobile burger -->
      <button class="md:hidden" @click="menuOpen = !menuOpen" :class="scrolled ? 'text-primary-800' : 'text-white'">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path v-if="!menuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile menu -->
    <div v-if="menuOpen" class="md:hidden bg-white shadow-lg px-6 pb-4 pt-2">
      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        class="block py-2 text-sm font-medium text-gray-700 hover:text-primary-800"
        @click="menuOpen = false"
      >
        {{ link.label }}
      </a>
      <a href="#contacto" class="mt-3 block text-center text-sm font-medium px-4 py-2 rounded border border-primary-800 text-primary-800" @click="menuOpen = false">
        Marcar Consulta
      </a>
    </div>
  </header>
</template>
