<script setup lang="ts">
const stackGroups = [
  {
    title: "Frontend",
    items: ["Vue 3", "TypeScript", "Tailwind CSS"]
  },
  {
    title: "Frameworks",
    items: ["React.js", "Vue.js"]
  },
  {
    title: "Design",
    items: ["Figma", "Adobe Photoshop", "Adobe Premiere", "DaVinci Resolve", "Procreate", "Blender"]
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Vite"]
  }
];
</script>

<template>
  <main class="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2">
    <div>
      <p class="text-xs uppercase tracking-[0.25em] text-sky-200">Sobre mí</p>
      <h1 class="mt-5 text-5xl font-medium tracking-tight md:text-7xl">
        Nayra Vázquez Mateo
      </h1>
      <figure class="mt-4 mr-auto w-full max-w-xl">
        <img
            src="/images/about/referencia-visual.jpeg"
            alt="Referencia visual de diseño digital con formas botánicas y tonos violetas"
            loading="lazy"
            class="w-full max-w-xl rounded-2xl border border-white/15 object-contain"
        />
        <figcaption class="mt-3 text-sm text-white/60">
            Referencia visual para mi exploración de arte y tecnología.
            (imagen sacada de Pinterest)
        </figcaption>
        </figure>
    </div>

    <div class="space-y-5 text-lg leading-relaxed text-white/70">
      <p>
        Soy Nayra, una artista visual, diseñadora y desarrolladora de Applicaciones Web ubicada en Valencia, España. En la cuestión laboral, me centro en la creación de páginas web en colaboración con empresas biotecnológicas, como Mycrospace, para desarrollar soluciones digitales que integren la biotecnología y la tecnología web. Además, me dedico a la creación de proyectos artísticos personales, explorando la relación entre el cuerpo, la imagen y la memoria a través de medios como la fotografía, la pintura y los medios digitales.
        Vengo de un ámbito académico y profesional en el que la experimentación y la investigación son fundamentales, lo que me ha permitido desarrollar un enfoque creativo y analítico en mi trabajo. 
        
      </p>
      <p>
        Mi trabajo tradicional se centra en técnicas como la fotografía, la pintura y medios digitales para explorar
        cómo una imagen puede construir una narración y abrir preguntas. <span class="font-medium text-sky-200">Me interesa la relación y la experimentación entre la imagen y el cuerpo, utilizando las nuevas herramientas que van surgiendo, como la Inteligencia Artificial.</span>
      </p>
      <p class="text-shadow-white text-sm">
        Para más información sobre colaboraciones, proyectos o encargos, puedes contactarme a través de apartado de "contacto".
      </p>
        <section class="mt-10">
            <h2 class="text-sm font-medium uppercase tracking-[0.2em] text-blue-200">
                Stack tecnológico
            </h2>

            <div class="mt-5 grid gap-6 sm:grid-cols-2">
                <div v-for="group in stackGroups" :key="group.title">
                <h3 class="mb-3 text-sm text-white/55">{{ group.title }}</h3>

                <ul class="flex flex-wrap gap-2">
                    <li
                    v-for="item in group.items"
                    :key="item"
                    class="rounded-full border border-white/15 px-3 py-2 text-sm text-white/75"
                    >
                    {{ item }}
                    </li>
                </ul>
                </div>
            </div>
    </section>
    </div>  
   
  </main>
</template>