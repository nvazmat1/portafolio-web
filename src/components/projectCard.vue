<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import type { PortfolioProject } from '@/data/Portfolio'

const props = defineProps<{
  project: PortfolioProject
}>()

const detailsOpen = ref(false)
const cover = computed(() => props.project.media[0])
</script>

<template>
  <article class="rounded-3xl border border-white/15 bg-white/[0.03] p-5">
    <div v-if="cover" class="overflow-hidden rounded-2xl bg-slate-900">
      <img
        v-if="cover.type === 'image'"
        :src="cover.src"
        :alt="cover.alt"
        class="h-72 w-full object-cover"
      />
      <video
        v-else
        :src="cover.src"
        :poster="cover.poster"
        controls
        playsinline
        class="h-72 w-full object-cover"
      />
    </div>

    <p class="mt-5 text-xs uppercase tracking-widest text-sky-200">
      {{ project.number }} · {{ project.category }}
    </p>
    <h2 class="mt-3 text-2xl font-medium">{{ project.title }}</h2>
    <p class="mt-3 leading-relaxed text-white/65">{{ project.summary }}</p>

    <button
      type="button"
      class="mt-5 inline-flex items-center gap-2 text-sm text-sky-100"
      :aria-expanded="detailsOpen"
      @click="detailsOpen = !detailsOpen"
    >
      {{ detailsOpen ? 'Ocultar detalles' : 'Leer detalles' }}
      <ArrowUpRight :size="16" />
    </button>

    <p v-if="detailsOpen" class="mt-4 leading-relaxed text-white/70">
      {{ project.description }}
    </p>
  </article>
</template>