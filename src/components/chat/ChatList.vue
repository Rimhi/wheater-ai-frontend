<script setup lang="ts">
import { useChatStore } from '@/stores/chatStore'
import type { Chat } from '@/types/chat'
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
const chatStore = useChatStore()
const route = useRoute()

defineProps<{
  chats: Chat[]
  currentChatId?: number
}>()

const emit = defineEmits<{
  select: [chatId: number]
  create: []
}>()

onMounted(async () => {
  await chatStore.loadChats()
})

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Hoy'
  if (diffDays === 1) return 'Ayer'
  if (diffDays < 7) return `Hace ${diffDays} días`
  return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
}
</script>

<template>
  <div class="flex flex-col h-full bg-gray-50 border-blue-200 border-t-2 pt-2">
    <!-- Chat List -->
    <div class="flex-1 overflow-y-auto">
      <div v-if="chats.length === 0" class="p-6 text-center">
        <p class="text-sm">No hay conversaciones aún</p>
      </div>

      <div
        v-for="chat in chats"
        :key="chat.id"
        @click="emit('select', chat.id)"
        :class="[
          'p-4 border-b border-gray-200  cursor-pointer transition-all duration-200',
          chat.id === currentChatId && route.name === 'chat'
            ? 'bg-blue-50 border-l-4 border-l-blue-500'
            : 'bg-white ',
        ]"
      >
        <h3 class="font-medium text-gray-900 text-sm mb-1 truncate">
          {{ chat.title }}
        </h3>
        <p class="text-xs text-gray-500">
          {{ formatDate(chat.updated_at) }}
        </p>
      </div>
    </div>
  </div>
</template>
