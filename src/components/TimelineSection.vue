<script setup>
const milestones = [
  {
    year: '20XX',
    title: 'Licenciatura em Solicitadoria',
    description: '[Placeholder — instituição de ensino e conclusão do curso]',
  },
  {
    year: '20XX',
    title: 'Início de carreira',
    description: '[Placeholder — primeiros passos profissionais, primeiro escritório ou entidade onde trabalhou]',
  },
  {
    year: '20XX',
    title: 'Especialização',
    description: '[Placeholder — formação complementar, especializações ou áreas de foco adquiridas]',
  },
  {
    year: '20XX',
    title: 'Abertura do escritório próprio',
    description: '[Placeholder — criação do seu próprio espaço e afirmação da identidade profissional independente]',
  },
]
</script>

<template>
  <section id="percurso" class="py-24 bg-primary-900">
    <div class="mx-auto max-w-4xl px-6">
      <div class="text-center mb-16">
        <p class="text-gold-400 text-xs font-semibold tracking-[0.2em] uppercase mb-4">Percurso</p>
        <h2 class="font-serif text-4xl font-semibold text-white">Uma carreira construída<br />com dedicação</h2>
        <div class="w-10 h-0.5 bg-gold-400 mx-auto mt-6"></div>
      </div>

      <div class="relative">
        <!-- vertical line -->
        <div class="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 hidden md:block"></div>

        <div class="space-y-12">
          <div
            v-for="(item, i) in milestones"
            :key="item.year"
            :class="['relative flex flex-col md:flex-row gap-6 md:gap-0', i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse']"
          >
            <!-- Content -->
            <div class="md:w-1/2" :class="i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'">
              <p class="text-gold-400 font-semibold text-sm mb-1">{{ item.year }}</p>
              <h3 class="font-serif text-xl text-white font-medium mb-2">{{ item.title }}</h3>
              <p class="text-white/60 text-sm leading-relaxed">{{ item.description }}</p>
            </div>

            <!-- Dot -->
            <div class="hidden md:flex absolute left-1/2 top-1 -translate-x-1/2 w-4 h-4 rounded-full bg-gold-400 border-4 border-primary-900 z-10"></div>

            <!-- Spacer -->
            <div class="md:w-1/2"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
