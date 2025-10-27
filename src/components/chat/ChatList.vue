<script setup lang="ts">
import { useChatStore } from '@/stores/chatStore'
import type { Chat } from '@/types/chat'
import { onMounted, ref } from 'vue'
import { LuTrash } from 'vue-icons-plus/lu'
import { useRoute } from 'vue-router'
const chatStore = useChatStore()
const route = useRoute()
const isOpen = ref(false)
const chatSelected = ref<Chat>()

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

const onMondal = async (chat: Chat) => {
  chatSelected.value = chat
  isOpen.value = true
}
const onDelete = async () => {
  if (chatSelected.value) {
    await chatStore.deleteChat(chatSelected.value.id)
    isOpen.value = false
  }
}
</script>

<template>
  <div class="flex flex-col h-full bg-gray-50 border-blue-200 border-t-2 pt-2">
    <div class="flex-1 overflow-y-auto">
      <div v-if="chats.length === 0" class="p-6 text-center">
        <p class="text-sm">No hay conversaciones aún</p>
      </div>

      <div
        v-for="chat in chats"
        :key="chat.id"
        @click="emit('select', chat.id)"
        :class="[
          'flex items-center justify-between p-4 border-b border-gray-200 cursor-pointer transition-all duration-200',
          chat.id === currentChatId && route.name === 'chat'
            ? 'bg-blue-50 border-l-4 border-l-blue-500'
            : 'bg-white ',
        ]"
      >
        <!-- Contenedor texto limitado de ancho -->
        <div class="flex-1 min-w-0">
          <h3
            class="font-medium text-gray-900 text-sm mb-1 truncate whitespace-nowrap overflow-hidden max-w-[160px]"
            title="{{ chat.title }}"
          >
            {{ chat.title }}
          </h3>
          <p class="text-xs text-gray-500">
            {{ formatDate(chat.updated_at) }}
          </p>
        </div>
        <LuTrash
          @click="onMondal(chat)"
          class="ml-2 h-4 w-4 text-gray-400 cursor-pointer hover:text-red-500 flex-shrink-0"
        />
      </div>
    </div>
  </div>

  <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
    <div class="bg-white p-6 rounded-md shadow-lg">
      <p class="text-lg font-medium mb-4">¿Estás seguro de eliminar este chat?</p>
      <div class="flex justify-end">
        <button
          @click="isOpen = false"
          class="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-100"
        >
          Cancelar
        </button>
        <button
          @click="onDelete"
          class="px-4 py-2 text-sm text-red-600 border border-red-600 rounded-md hover:bg-red-600 hover:text-white"
        >
          Eliminar
        </button>
      </div>
    </div>
  </div>
</template>
