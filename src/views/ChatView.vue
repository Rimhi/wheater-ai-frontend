<script setup lang="ts">
import { onMounted, ref, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useChatStore } from '../stores/chatStore'
import ChatMessage from '../components/chat/ChatMessage.vue'
import ChatInput from '../components/chat/ChatInput.vue'

const route = useRoute()
const router = useRouter()
const chatStore = useChatStore()
const messagesContainer = ref<HTMLElement | null>(null)

onMounted(async () => {
  const chatId = route.params.id
  if (chatId) {
    await chatStore.loadChat(Number(chatId))
    scrollToBottom()
  }
})

watch(
  () => route.params.id,
  async (newId) => {
    if (newId) {
      await chatStore.loadChat(Number(newId))
      scrollToBottom()
    }
  },
)

watch(
  () => chatStore.currentChat?.messages,
  () => {
    nextTick(() => scrollToBottom())
  },
  { deep: true },
)

function scrollToBottom() {
  nextTick(() => {
    if (chatStore.currentChat?.messages?.length) {
      const lastMessageId =
        chatStore.currentChat.messages[chatStore.currentChat.messages.length - 1]?.id
      const lastMessageEl = document.getElementById(`message-${lastMessageId}`)

      if (lastMessageEl) {
        lastMessageEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
        console.log('Scrolling to message:', lastMessageId)
      } else {
        console.log('No se encontró el elemento del último mensaje')
        if (messagesContainer.value) {
          messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
        }
      }
    }
  })
}

async function handleSendMessage(message: string) {
  if (!chatStore.currentChat) {
    await chatStore.sendMessage(0, message)
    if (chatStore.currentChat) {
      router.push(`/chat/${chatStore.currentChat?.id}`)
    }
  } else {
    await chatStore.sendMessage(chatStore.currentChat.id, message)
  }
  scrollToBottom()
}
</script>

<template>
  <div class="flex flex-1 w-full h-full">
    <main class="flex-1 flex flex-col h-full">
      <div
        v-if="chatStore.loading && !chatStore.currentChat"
        class="flex h-full justify-center items-center"
      >
        <div class="text-center">
          <svg
            class="animate-spin h-10 w-10 text-blue-500 mx-auto mb-4"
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
          <p class="text-gray-600">Cargando conversación...</p>
        </div>
      </div>

      <div v-else-if="chatStore.currentChat" class="flex flex-col h-full">
        <div
          ref="messagesContainer"
          class="flex-1 overflow-auto px-4 py-6 bg-gradient-to-b from-gray-50 to-gray-100 h-[calc(100%-80px)]"
        >
          <div class="max-w-4xl mx-auto">
            <ChatMessage
              v-for="message in chatStore.currentChat.messages"
              :key="message.id"
              :message="message"
            />
          </div>
        </div>
        <div class="sticky bottom-0 bg-white border-t border-gray-300 h-[80px]">
          <ChatInput :disabled="chatStore.sending" @send="handleSendMessage" />
        </div>
      </div>

      <div v-else class="flex flex-col h-full">
        <div class="flex-1 flex flex-col justify-center items-center">
          <div class="text-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-20 w-20 text-blue-400 mx-auto mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <h2 class="text-xl font-semibold text-gray-900 mb-2">
              No hay conversación seleccionada
            </h2>
            <p class="text-gray-600 mb-4">Escribe un mensaje para crear una nueva conversación</p>
            <button
              @click="chatStore.currentChat = null"
              class="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              Crear nueva conversación
            </button>
          </div>
        </div>
        <div class="sticky bottom-0 bg-white border-t border-gray-300 h-[80px]">
          <ChatInput :disabled="chatStore.sending" @send="handleSendMessage" />
        </div>
      </div>
    </main>
  </div>
</template>
