<script setup lang="ts">
import { ref } from 'vue'

const menuOpen = ref(false)

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-white">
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
        <RouterLink to="/#proyectos" @click="closeMenu">Proyectos</RouterLink>
        <RouterLink to="/sobre-mi" @click="closeMenu">Sobre mí</RouterLink>
        <RouterLink to="/contacto" @click="closeMenu">Contacto</RouterLink>
      </nav>
    </header>

    <RouterView />
  </div>
</template>