<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowLeft, ArrowRight, Pause, Play } from '@lucide/vue'
import { projects } from '@/data/Portfolio'
import type { ImageMedia } from '@/data/Portfolio'

const slides = projects.flatMap((project) =>
  project.media
    .filter((media): media is ImageMedia => media.type === 'image')
    .map((media) => ({
      key: `${project.slug}-${media.src}`,
      projectTitle: project.title,
      projectCategory: project.category,
      media,
    })),
)

const carousel = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
const reduceMotion = ref(false)
const pointerPaused = ref(false)
const focusPaused = ref(false)
const manuallyPaused = ref(false)

const activeSlide = computed(() => slides[activeIndex.value])
const autoplayPaused = computed(() =>
  reduceMotion.value
  || pointerPaused.value
  || focusPaused.value
  || manuallyPaused.value,
)

let intervalId: number | undefined
let motionPreference: MediaQueryList | undefined

function selectPhoto(index: number) {
  const count = slides.length
  if (count === 0) return
  activeIndex.value = (index + count) % count
}

function nextPhoto() {
  selectPhoto(activeIndex.value + 1)
}

function previousPhoto() {
  selectPhoto(activeIndex.value - 1)
}

function stopAutoplay() {
  if (intervalId === undefined) return
  window.clearInterval(intervalId)
  intervalId = undefined
}

function refreshAutoplay() {
  stopAutoplay()
  if (autoplayPaused.value || slides.length < 2) return
  intervalId = window.setInterval(nextPhoto, 5000)
}

function handleFocusout(event: FocusEvent) {
  const nextTarget = event.relatedTarget
  if (nextTarget instanceof Node && carousel.value?.contains(nextTarget)) return
  focusPaused.value = false
  refreshAutoplay()
}

function handleMotionPreference(event: MediaQueryListEvent) {
  reduceMotion.value = event.matches
  refreshAutoplay()
}

function toggleAutoplay() {
  manuallyPaused.value = !manuallyPaused.value
  refreshAutoplay()
}

onMounted(() => {
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduceMotion.value = motionPreference.matches
  motionPreference.addEventListener('change', handleMotionPreference)
  refreshAutoplay()
})

onBeforeUnmount(() => {
  stopAutoplay()
  motionPreference?.removeEventListener('change', handleMotionPreference)
})
</script>

<template>
  <div
    v-if="activeSlide"
    ref="carousel"
    role="region"
    aria-label="Carrusel de proyectos visuales"
    aria-roledescription="carrusel"
    aria-live="off"
    class="relative mx-auto aspect-[4/5] w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/15 bg-slate-900"
    @mouseenter="pointerPaused = true; refreshAutoplay()"
    @mouseleave="pointerPaused = false; refreshAutoplay()"
    @focusin="focusPaused = true; refreshAutoplay()"
    @focusout="handleFocusout"
  >
    <Transition name="photo-fade" mode="out-in">
      <figure
        :key="activeSlide.key"
        role="group"
        :aria-label="`Imagen ${activeIndex + 1} de ${slides.length}: ${activeSlide.projectTitle}, ${activeSlide.media.caption}`"
        aria-roledescription="diapositiva"
        class="absolute inset-0"
      >
        <img
          :src="activeSlide.media.src"
          :alt="activeSlide.media.alt"
          fetchpriority="high"
          class="h-full w-full object-cover opacity-90"
        />

        <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-transparent px-6 pb-24 pt-28">
          <p class="text-xs uppercase tracking-[0.2em] text-sky-200">
            {{ activeSlide.projectCategory }} · {{ String(activeIndex + 1).padStart(2, '0') }} / {{ String(slides.length).padStart(2, '0') }}
          </p>
          <p class="mt-2 text-2xl font-medium">{{ activeSlide.projectTitle }}</p>
          <p class="mt-1 text-sm text-white/75">{{ activeSlide.media.caption }}</p>
        </figcaption>
      </figure>
    </Transition>

    <div class="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between gap-2">
      <button
        type="button"
        class="rounded-full border border-white/25 bg-slate-950/65 p-3 text-white backdrop-blur"
        aria-label="Imagen anterior"
        @click="previousPhoto"
      >
        <ArrowLeft :size="18" />
      </button>

      <div class="flex items-center gap-2 rounded-full bg-slate-950/65 px-3 py-2 backdrop-blur">
        <button
          v-for="(slide, index) in slides"
          :key="slide.key"
          type="button"
          class="h-2.5 w-2.5 rounded-full transition-colors"
          :class="activeIndex === index ? 'bg-sky-200' : 'bg-white/45'"
          :aria-label="`Mostrar ${slide.projectTitle}: ${slide.media.caption}`"
          :aria-current="activeIndex === index ? 'true' : undefined"
          @click="selectPhoto(index)"
        />
      </div>

      <button
        type="button"
        class="rounded-full border border-white/25 bg-slate-950/65 p-3 text-white backdrop-blur"
        :aria-label="manuallyPaused ? 'Reanudar carrusel' : 'Pausar carrusel'"
        @click="toggleAutoplay"
      >
        <Play v-if="manuallyPaused" :size="18" />
        <Pause v-else :size="18" />
      </button>

      <button
        type="button"
        class="rounded-full border border-white/25 bg-slate-950/65 p-3 text-white backdrop-blur"
        aria-label="Imagen siguiente"
        @click="nextPhoto"
      >
        <ArrowRight :size="18" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.photo-fade-enter-active,
.photo-fade-leave-active {
  transition: opacity 500ms ease;
}

.photo-fade-enter-from,
.photo-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .photo-fade-enter-active,
  .photo-fade-leave-active {
    transition: none;
  }
}
</style>
