<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { useContactForm } from '@/composables/useContactForm'

const { name, email, message, submitted, valid, submit } = useContactForm()
</script>

<template>
  <main class="mx-auto max-w-2xl px-6 py-20">
    <p class="text-xs uppercase tracking-[0.25em] text-sky-200">Contacto</p>
    <h1 class="mt-5 text-5xl font-medium md:text-7xl">Cuéntame tu proyecto.</h1>

    <form v-if="!submitted" class="mt-10 grid gap-5" @submit.prevent="submit">
      <label class="grid gap-2">
        Nombre
        <input v-model="name" required class="rounded-xl border border-white/20 bg-white/5 p-3" />
      </label>

      <label class="grid gap-2">
        Correo electrónico
        <input v-model="email" type="email" required class="rounded-xl border border-white/20 bg-white/5 p-3" />
      </label>

      <label class="grid gap-2">
        Mensaje
        <textarea v-model="message" minlength="10" required rows="5" class="rounded-xl border border-white/20 bg-white/5 p-3" />
      </label>

      <Button type="submit" :disabled="!valid">Preparar mensaje</Button>

      <p class="text-sm text-white/55">
       //intentar que mande correo de verdad.
      </p>
    </form>

    <p v-else class="mt-8 rounded-xl border border-sky-200/30 p-5" role="status">
      Gracias por confiar en mí, {{ name }}, contestaré lo antes posible!
    </p>
  </main>
</template>