<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  send: [message: string]
}>()

defineProps<{
  disabled?: boolean
}>()

const message = ref('')

function handleSubmit() {
  const trimmed = message.value.trim()
  if (trimmed) {
    emit('send', trimmed)
    message.value = ''
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleSubmit()
  }
}
</script>

<template>
  <div class="border-t border-gray-200 bg-white p-4">
    <div class="flex gap-3 max-w-4xl mx-auto">
      <textarea
        v-model="message"
        @keydown="handleKeydown"
        :disabled="disabled"
        placeholder="Escribe tu pregunta sobre el clima..."
        rows="1"
        class="flex-1 resize-none rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm md:text-base text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 max-h-32 overflow-y-auto"
      />
      <button
        @click="handleSubmit"
        :disabled="disabled || !message.trim()"
        class="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl font-medium text-sm md:text-base hover:from-primary-600 hover:to-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95"
      >
        <span v-if="!disabled">Enviar</span>
        <span v-else class="flex items-center gap-2">
          <svg
            class="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            ></circle>
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          Enviando...
        </span>
      </button>
    </div>
  </div>
</template>
