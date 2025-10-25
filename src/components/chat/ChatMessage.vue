<script setup lang="ts">
import type { Message } from '@/types/chat'
import { computed } from 'vue'
import { marked } from 'marked'
const props = defineProps<{
  message: Message
}>()

const formatTime = (dateString: string) => {
  return new Date(dateString).toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  })
}
const formatedResponse = computed(() => {
  return marked.parse(props.message.content, { breaks: true })
})
</script>

<template>
  <div
    :class="[
      'flex w-full mb-4 animate-fade-in message',
      message.is_user ? 'justify-end' : 'justify-start',
    ]"
    :id="`message-${message.id}`"
  >
    <div
      :class="[
        'max-w-[75%] md:max-w-[60%] px-4 py-3 rounded-2xl shadow-sm',
        message.is_user
          ? 'bg-gradient-to-br text-white from-blue-500 to-blue-600  rounded-br-md'
          : 'bg-white  text-blue-900  rounded-bl-md border border-blue-200 ',
      ]"
    >
      <div
        v-html="formatedResponse"
        class="text-sm md:text-base whitespace-pre-wrap break-words leading-relaxed"
      />
      <span :class="['text-xs mt-1 block', message.is_user ? 'text-blue-100' : 'text-blue-500']">
        {{ formatTime(message.created_at) }}
      </span>
    </div>
  </div>
</template>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}
</style>
