<template>
  <form @submit.prevent="submitLead" class="bg-white rounded-2xl border border-surface-200/80 p-6">
    <h3 class="font-display font-bold text-lg text-surface-900 mb-1">¿Te interesa esta propiedad?</h3>
    <p class="text-sm text-surface-500 mb-5">Completa el formulario y te contactaremos pronto.</p>

    <!-- Success message -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
    >
      <div v-if="submitted" class="p-4 rounded-xl bg-accent/10 border border-accent/20 mb-5">
        <div class="flex items-center gap-2 text-accent font-semibold text-sm mb-1">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          ¡Mensaje enviado!
        </div>
        <p class="text-sm text-surface-600">Nos pondremos en contacto contigo lo antes posible.</p>
      </div>
    </Transition>

    <div v-if="!submitted" class="space-y-4">
      <!-- Name -->
      <div>
        <label for="lead-name" class="block text-sm font-medium text-surface-700 mb-1">Nombre *</label>
        <input
          id="lead-name"
          v-model="form.name"
          type="text"
          required
          placeholder="Tu nombre completo"
          class="w-full rounded-xl border border-surface-200 bg-surface-50 px-4 py-2.5 text-sm text-surface-700 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
        />
      </div>

      <!-- Email -->
      <div>
        <label for="lead-email" class="block text-sm font-medium text-surface-700 mb-1">Email *</label>
        <input
          id="lead-email"
          v-model="form.email"
          type="email"
          required
          placeholder="tu@email.com"
          class="w-full rounded-xl border border-surface-200 bg-surface-50 px-4 py-2.5 text-sm text-surface-700 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
        />
      </div>

      <!-- Phone -->
      <div>
        <label for="lead-phone" class="block text-sm font-medium text-surface-700 mb-1">Teléfono</label>
        <input
          id="lead-phone"
          v-model="form.phone"
          type="tel"
          placeholder="+1 (613) 555-0000"
          class="w-full rounded-xl border border-surface-200 bg-surface-50 px-4 py-2.5 text-sm text-surface-700 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
        />
      </div>

      <!-- Message -->
      <div>
        <label for="lead-message" class="block text-sm font-medium text-surface-700 mb-1">Mensaje *</label>
        <textarea
          id="lead-message"
          v-model="form.message"
          required
          rows="3"
          placeholder="Estoy interesado en agendar una visita..."
          class="w-full rounded-xl border border-surface-200 bg-surface-50 px-4 py-2.5 text-sm text-surface-700 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all resize-none"
        />
      </div>

      <!-- Error -->
      <p v-if="errorMsg" class="text-sm text-danger font-medium">{{ errorMsg }}</p>

      <!-- Submit -->
      <button
        type="submit"
        :disabled="submitting"
        class="w-full py-3 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold shadow-lg shadow-brand-500/20 hover:shadow-brand-500/30 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200"
      >
        <span v-if="submitting" class="flex items-center justify-center gap-2">
          <svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Enviando...
        </span>
        <span v-else>Enviar solicitud</span>
      </button>
    </div>

    <!-- Send another -->
    <button
      v-if="submitted"
      @click="resetForm"
      class="w-full mt-3 py-2.5 rounded-xl border border-surface-200 text-sm font-medium text-surface-600 hover:bg-surface-50 transition-colors"
    >
      Enviar otro mensaje
    </button>
  </form>
</template>

<script setup lang="ts">
const props = defineProps<{
  propertyId: string
}>()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  message: '',
})

const submitting = ref(false)
const submitted = ref(false)
const errorMsg = ref('')

async function submitLead() {
  submitting.value = true
  errorMsg.value = ''

  try {
    await $fetch('/api/leads', {
      method: 'POST',
      body: {
        propertyId: props.propertyId,
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
      },
    })
    submitted.value = true
  } catch (err: any) {
    errorMsg.value = err?.data?.statusMessage || 'Error al enviar. Intenta de nuevo.'
  } finally {
    submitting.value = false
  }
}

function resetForm() {
  form.name = ''
  form.email = ''
  form.phone = ''
  form.message = ''
  submitted.value = false
  errorMsg.value = ''
}
</script>
