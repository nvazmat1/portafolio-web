<script setup lang="ts">
import { ref } from 'vue'

const menuOpen = ref(false)
const currentYear = new Date().getFullYear()

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <div id="top" class="min-h-screen bg-slate-950 text-white">
    <header class="relative mx-auto flex max-w-7xl items-center justify-between border-b border-white/10 px-6 py-6">
      <RouterLink to="/" class="font-medium" @click="closeMenu">
        Nayra Vázquez
      </RouterLink>

      <button
        type="button"
        class="rounded-full border border-white/20 px-4 py-2 text-sm md:hidden"
        :aria-expanded="menuOpen"
        aria-controls="main-navigation"
        @click="menuOpen = !menuOpen"
      >
        {{ menuOpen ? 'Cerrar' : 'Menú' }}
      </button>

      <nav
        id="main-navigation"
        class="absolute right-6 top-20 z-20 gap-5 rounded-2xl border border-white/15 bg-slate-900 p-5 text-sm md:static md:flex md:border-0 md:bg-transparent md:p-0"
        :class="menuOpen ? 'grid' : 'hidden md:flex'"
        aria-label="Navegación principal"
      >
        <RouterLink to="/sobre-mi" @click="closeMenu">Sobre mí</RouterLink>
        <RouterLink to="/contacto" @click="closeMenu">Contacto</RouterLink>
      </nav>
    </header>

    <RouterView />

    <footer class="border-t border-white/10">
      <div class="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:grid-cols-2 sm:items-end">
        <div>
          <RouterLink to="/" class="font-medium tracking-wide">
            Nayra Vázquez Mateo
          </RouterLink>
          <p class="mt-2 text-sm text-white/55">
            Artista visual · Diseño · Desarrollo frontend
          </p>
        </div>

        <nav
          class="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70 sm:justify-end"
          aria-label="Enlaces del pie de página"
        >
          <RouterLink to="/sobre-mi" class="hover:text-sky-200">
            Sobre mí
          </RouterLink>
          <RouterLink to="/contacto" class="hover:text-sky-200">
            Contacto
          </RouterLink>
          <a href="#top" class="hover:text-sky-200">Volver arriba ↑</a>
        </nav>

        <p class="text-xs text-white/40 sm:col-span-2">
          © {{ currentYear }} Nayra Vázquez Mateo
        </p>
      </div>
    </footer>
  </div>
</template>
