<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowLeft, ArrowRight, Pause, Play } from '@lucide/vue'
import { projects } from '@/data/Portfolio'
import type { ImageMedia } from '@/data/Portfolio'

const photoProject = projects.find(
  (project) => project.slug === 'entre-el-ruido-y-la-forma',
)

const photographs = photoProject?.media.filter(
  (media): media is ImageMedia => media.type === 'image',
) ?? []

const carousel = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
const reduceMotion = ref(false)
const pointerPaused = ref(false)
const focusPaused = ref(false)
const manuallyPaused = ref(false)

const activePhoto = computed(() => photographs[activeIndex.value])
const autoplayPaused = computed(() =>
  reduceMotion.value
  || pointerPaused.value
  || focusPaused.value
  || manuallyPaused.value,
)

let intervalId: number | undefined
let motionPreference: MediaQueryList | undefined

function selectPhoto(index: number) {
  const count = photographs.length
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
  if (autoplayPaused.value || photographs.length < 2) return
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
    v-if="activePhoto"
    ref="carousel"
    role="region"
    aria-label="Carrusel de fotografías de la serie"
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
        :key="activePhoto.src"
        role="group"
        :aria-label="`Fotografía ${activeIndex + 1} de ${photographs.length}`"
        aria-roledescription="diapositiva"
        class="absolute inset-0"
      >
        <img
          :src="activePhoto.src"
          :alt="activePhoto.alt"
          fetchpriority="high"
          class="h-full w-full object-cover opacity-90"
        />

        <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-transparent px-6 pb-24 pt-28">
          <p class="text-xs uppercase tracking-[0.2em] text-sky-200">
            Serie fotográfica · {{ String(activeIndex + 1).padStart(2, '0') }}
          </p>
          <p class="mt-2 text-2xl font-medium">{{ activePhoto.caption }}</p>
        </figcaption>
      </figure>
    </Transition>

    <div class="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between gap-2">
      <button
        type="button"
        class="rounded-full border border-white/25 bg-slate-950/65 p-3 text-white backdrop-blur"
        aria-label="Fotografía anterior"
        @click="previousPhoto"
      >
        <ArrowLeft :size="18" />
      </button>

      <div class="flex items-center gap-2 rounded-full bg-slate-950/65 px-3 py-2 backdrop-blur">
        <button
          v-for="(photo, index) in photographs"
          :key="photo.src"
          type="button"
          class="h-2.5 w-2.5 rounded-full transition-colors"
          :class="activeIndex === index ? 'bg-sky-200' : 'bg-white/45'"
          :aria-label="`Mostrar fotografía ${index + 1}: ${photo.caption}`"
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
        aria-label="Fotografía siguiente"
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
