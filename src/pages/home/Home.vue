<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { Button } from '@/components/ui/button'

import { projects } from '@/data/portfolio'
import ProjectCard from '@/components/ProjectCard.vue'

import { computed, ref } from 'vue'

const activeCategory = ref('Todos')

const categories = computed(() => [
  'Todos',
  ...new Set(projects.map((project) => project.category)),
])

const filteredProjects = computed(() =>
  activeCategory.value === 'Todos'
    ? projects
    : projects.filter((project) => project.category === activeCategory.value),
)
</script>

<template>
  <main class="min-h-screen overflow-hidden bg-[#080b14] text-slate-100">
    <section
      class="mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr]"
    >
      <div class="relative z-10">
        <p class="text-xs uppercase tracking-[0.22em] text-sky-200">
          Artista visual · Diseño · Desarrollo frontend
        </p>

        <h1 class="mt-8 max-w-3xl text-6xl font-medium leading-[0.95] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
          Arte, tecnología
          <span class="block text-blue-200">e imagen.</span>
        </h1>

        <p class="mt-7 max-w-lg text-base leading-7 text-slate-300 sm:text-lg">
          Exploro cómo se encuentran la curiosidad tecnológica, la Inteligencia artificial y la sensibilidad
          artística a través de imágenes y experiencias digitales.
        </p>

        <Button
          as-child
          class="mt-9 rounded-full border border-sky-100/30 bg-sky-200 px-6 text-slate-950 hover:bg-sky-100"
        >
          <a href="#proyectos">
            Explorar proyectos
            <ArrowUpRight />
          </a>
        </Button>
      </div>

      <div class="relative mx-auto w-full max-w-xl">
        <div
          class="absolute -inset-10 rounded-full bg-blue-500/15 blur-3xl"
          aria-hidden="true"
        ></div>

        <figure class="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/15 bg-slate-900">
          <img
            src="/images/fotos/Velo.JPG"
            alt="Figura con el rostro cubierto por una tela, fotografía en blanco y negro"
            class="h-full w-full object-cover opacity-85"
          />

          <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-6 pt-24">
            <p class="text-xs uppercase tracking-[0.2em] text-sky-200">
              Archivo visual · 01
            </p>
            <p class="mt-2 text-lg">Entre el ruido y la forma</p>
          </figcaption>
        </figure>

        <p class="absolute -bottom-8 right-2 text-xs tracking-widest text-slate-400">
          FOTOGRAFÍA · CUERPO · MEMORIA
        </p>
      </div>
    </section>


    <!--Tarjetas proyectos-->
    <section id="proyectos" class="sr-only">
      <h2>Proyectos</h2>
    </section>

    <section id="proyectos" class="mx-auto max-w-7xl px-6 pb-24">
      <p class="text-xs uppercase tracking-[0.25em] text-sky-200">Selección</p>
      <h2 class="mt-3 text-4xl font-medium tracking-tight md:text-6xl">
        Proyectos visuales
      </h2>

      <div class="my-7 flex flex-wrap gap-2" aria-label="Filtrar proyectos">
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          class="rounded-full border px-4 py-2 text-sm"
          :class="activeCategory === category
            ? 'border-sky-200 bg-sky-200 text-slate-950'
            : 'border-white/20 text-white/75'"
          :aria-pressed="activeCategory === category"
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      
      </div>

      <div class="mt-10 grid gap-6 lg:grid-cols-2">
        <ProjectCard
          v-for="project in filteredProjects"
          :key="project.slug"
          :project="project"
        />
      </div>
    </section>
  </main>
</template>