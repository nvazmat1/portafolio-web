import { computed, ref } from 'vue'

export function useContactForm() {
  const name = ref('')
  const email = ref('')
  const message = ref('')
  const submitted = ref(false)

  const valid = computed(() =>
    name.value.trim().length > 0
    && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)
    && message.value.trim().length >= 10,
  )

  function submit() {
    if (!valid.value) return
    submitted.value = true
  }

  return { name, email, message, submitted, valid, submit }
}

