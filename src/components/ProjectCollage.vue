<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { PortfolioProject } from '@/data/Portfolio'

const props = defineProps<{
  project: PortfolioProject
}>()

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

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    selectImage(selectedIndex.value + 1)
  }

  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    selectImage(selectedIndex.value - 1)
  }
}
</script>

<template>
  <div
    v-if="selectedMedia"
    tabindex="0"
    class="grid gap-4 focus-visible:outline-2 focus-visible:outline-sky-200 md:grid-cols-[1fr_150px]"
    @keydown="handleKeydown"
  >
    <figure class="mx-auto w-fit max-w-full overflow-hidden rounded-3xl border border-white/15 bg-slate-950">
      <img
        v-if="selectedMedia.type === 'image'"
        :src="selectedMedia.src"
        :alt="selectedMedia.alt"
        class="block h-auto max-h-[75vh] max-w-full object-contain"
      />

      <video
        v-else
        :src="selectedMedia.src"
        :poster="selectedMedia.poster"
        :aria-label="selectedMedia.alt"
        controls
        playsinline
        class="block h-auto max-h-[75vh] max-w-full object-contain"
      />

      <figcaption class="space-y-3 p-4 text-sm text-white/65">
        <p class="font-medium text-white">{{ selectedMedia.caption }}</p>

        <template v-if="selectedMedia.type === 'image'">
          <dl
            v-if="selectedMedia.year || selectedMedia.technique || selectedMedia.dimensions || selectedMedia.format"
            class="grid gap-2"
          >
            <div v-if="selectedMedia.year">
              <dt class="text-xs uppercase tracking-wider text-white/40">Año</dt>
              <dd>{{ selectedMedia.year }}</dd>
            </div>

            <div v-if="selectedMedia.technique">
              <dt class="text-xs uppercase tracking-wider text-white/40">Técnica</dt>
              <dd>{{ selectedMedia.technique }}</dd>
            </div>

            <div v-if="selectedMedia.dimensions">
              <dt class="text-xs uppercase tracking-wider text-white/40">Dimensiones de la obra</dt>
              <dd>{{ selectedMedia.dimensions }}</dd>
            </div>

            <div v-if="selectedMedia.format">
              <dt class="text-xs uppercase tracking-wider text-white/40">Formato digital</dt>
              <dd>{{ selectedMedia.format }}</dd>
            </div>
          </dl>

          <p v-if="selectedMedia.description" class="max-w-2xl leading-relaxed">
            {{ selectedMedia.description }}
          </p>
        </template>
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
          class="block h-auto w-full object-contain"
        />

        <img
          v-else
          :src="media.poster || ''"
          :alt="media.alt"
          class="block h-auto w-full object-contain"
        />
      </button>
    </div>
  </div>
</template>
