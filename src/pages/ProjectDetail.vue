<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { projects } from '@/data/Portfolio'
import ProjectCollage from '@/components/ProjectCollage.vue'

const route = useRoute()

const project = computed(() =>
  projects.find((item) => item.slug === route.params.slug),
)
</script>

<template>
  <main v-if="project" class="mx-auto max-w-7xl px-6 py-16">
    <RouterLink to="/#proyectos" class="text-sm text-sky-200">
      ← Volver a proyectos
    </RouterLink>

    <p class="mt-12 text-xs uppercase tracking-widest text-sky-200">
      {{ project.number }} · {{ project.category }}
    </p>

    <h1 class="mt-4 max-w-4xl text-5xl font-medium tracking-tight md:text-7xl">
      {{ project.title }}
    </h1>

    <p class="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
      {{ project.description }}
    </p>

    <ProjectCollage class="mt-12" :project="project" />
  </main>

  <main v-else class="mx-auto max-w-7xl px-6 py-20">
    <h1 class="text-4xl">No se encontró ese proyecto.</h1>
    <RouterLink to="/" class="mt-5 inline-block text-sky-200">Volver al inicio</RouterLink>
  </main>
</template>
