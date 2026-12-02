<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { projects } from '@/data/Portfolio'

const photoProject = projects.find(
  (project) => project.slug === 'entre-el-ruido-y-la-forma',
)

const photographs =
  photoProject?.media.filter((media) => media.type === 'image') ?? []

const gallery = ref<HTMLDivElement | null>(null)
const segmentHeight = ref(0)
const cycles = [0, 1, 2]

function centerGallery() {
  if (!gallery.value) return

  segmentHeight.value = gallery.value.scrollHeight / 3
  gallery.value.scrollTop = segmentHeight.value
}

function handleGalleryScroll() {
  const element = gallery.value
  const height = segmentHeight.value

  if (!element || height === 0) return

  if (element.scrollTop >= height * 2) {
    element.scrollTop -= height
  } else if (element.scrollTop <= 0) {
    element.scrollTop += height
  }
}

onMounted(async () => {
  await nextTick()
  centerGallery()
  window.addEventListener('resize', centerGallery)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', centerGallery)
})
</script>

<template>
  <section
    v-if="photoProject && photographs.length"
    class="mx-auto grid max-w-7xl gap-10 px-6 py-10 lg:grid-cols-2 lg:gap-16"
  >
    <div class="py-8 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center">

      <h1 class="mt-6 font-serif text-5xl leading-tight md:text-7xl">
        {{ photoProject.title }}
      </h1>

      <p class="mt-8 text-xs text-white/45">
        Desplázate sobre las fotografías para explorar la serie
      </p>
    </div>

    <div
      ref="gallery"
      tabindex="0"
      aria-label="Galería fotográfica en bucle"
      class="h-[75vh] overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:outline-sky-200"
      @scroll.passive="handleGalleryScroll"
    >
      <div
        v-for="cycle in cycles"
        :key="cycle"
        class="space-y-6"
        aria-hidden="true"
      >
        <figure
          v-for="(photo, index) in photographs"
          :key="`${cycle}-${photo.src}`"
          class="flex h-[70vh] flex-col justify-center"
        >
          <div class="grid h-[64vh] place-items-center overflow-hidden rounded-3xl border border-white/15 bg-black/20 p-3">
            <img
              :src="photo.src"
              :alt="cycle === 1 ? photo.alt : ''"
              loading="lazy"
              class="block max-h-full max-w-full object-contain"
            />
          </div>

          <figcaption class="mt-3 text-sm text-white/60">
            0{{ index + 1 }} · {{ photo.caption }}
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>