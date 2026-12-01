<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { PortfolioProject } from '@/data/portfolio'

const props = defineProps<{
  project: PortfolioProject
}>()

//Revisar qué es este selectedIndex, si es un índice de la imagen seleccionada en el collage de imágenes del proyecto.
//Collage que aún no está llamado LLAMAR


const selectedIndex = ref(0)

const selectedMedia = computed(
  () => props.project.media[selectedIndex.value],
)

function selectImage(index: number) {
  const count = props.project.media.length
  if (count === 0) return
  selectedIndex.value = (index + count) % count
}

watch(
  () => props.project.slug,
  () => {
    selectedIndex.value = 0
  },
)
</script>

<template>
  <div v-if="selectedMedia" class="grid gap-4 md:grid-cols-[1fr_150px]">
    <figure class="overflow-hidden rounded-3xl border border-white/15 bg-slate-950">
      <img
        v-if="selectedMedia.type === 'image'"
        :src="selectedMedia.src"
        :alt="selectedMedia.alt"
        class="h-[420px] w-full object-cover"
      />

      <video
        v-else
        :src="selectedMedia.src"
        :poster="selectedMedia.poster"
        :aria-label="selectedMedia.alt"
        controls
        playsinline
        class="h-[420px] w-full object-cover"
      />

      <figcaption class="p-4 text-sm text-white/65">
        {{ selectedMedia.caption }}
      </figcaption>
    </figure>

    <div class="grid grid-cols-3 gap-3 md:grid-cols-1">
      <button
        v-for="(media, index) in project.media"
        :key="media.src"
        type="button"
        class="overflow-hidden rounded-xl border-2"
        :class="selectedIndex === index ? 'border-sky-200' : 'border-white/10'"
        :aria-label="`Mostrar ${media.caption}`"
        :aria-pressed="selectedIndex === index"
        @click="selectImage(index)"
      >
        <img
          v-if="media.type === 'image'"
          :src="media.src"
          :alt="media.alt"
          class="h-24 w-full object-cover"
        />
        <img
          v-else
          :src="media.poster || ''"
          :alt="media.alt"
          class="h-24 w-full object-cover"
        />
      </button>
    </div>
  </div>
</template>