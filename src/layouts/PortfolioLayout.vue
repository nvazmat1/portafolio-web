<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <header class="mx-auto flex max-w-7xl items-center justify-between border-b border-white/10 px-6 py-6">
      <RouterLink to="/" class="font-medium">Nayra Vázquez</RouterLink>

      <nav class="flex gap-5 text-sm text-white/70" aria-label="Navegación">
        <RouterLink to="/#proyectos">Proyectos</RouterLink>
        <RouterLink to="/sobre-mi">Sobre mí</RouterLink>
        <RouterLink to="/contacto">Contacto</RouterLink>
      </nav>
    </header>

    <RouterView />
  </div>
</template>