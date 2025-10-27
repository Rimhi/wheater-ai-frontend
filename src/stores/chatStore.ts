import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ChatService } from '@/services/chatService'
import type { Chat, Message } from '@/types/chat'

export const useChatStore = defineStore('chat', () => {
  const chats = ref<Chat[]>([])
  const currentChat = ref<Chat | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const sending = ref(false)

  async function loadChats() {
    loading.value = true
    error.value = null
    try {
      chats.value = await ChatService.getChats()
    } catch (e) {
      error.value = 'Error cargando chats'
      console.error(e)
    } finally {
      loading.value = false
    }
  }
  async function loadChat(chatId: number) {
    loading.value = true
    error.value = null
    try {
      currentChat.value = await ChatService.getChat(chatId)
    } catch (e) {
      error.value = 'Error cargando conversación'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  async function sendMessage(chatId: number, message: string) {
    if (!currentChat.value && !sending.value) {
      const newChat = await createChat(message)
      if (newChat) {
        currentChat.value = newChat
        chatId = newChat.id
      } else {
        return
      }
    } else if (!currentChat.value || sending.value) {
      return
    }

    sending.value = true
    error.value = null
    const userMessage: Message = {
      id: Date.now(),
      chat_id: chatId,
      content: message,
      is_user: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    currentChat.value.messages = currentChat.value.messages || []
    currentChat.value.messages.push(userMessage)

    try {
      const response = await ChatService.sendMessage(chatId, message)

      const assistantMessage: Message = {
        id: Date.now() + 1,
        chat_id: chatId,
        content: response.reply,
        is_user: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      currentChat.value.messages.push(assistantMessage)
    } catch (e) {
      error.value = 'Error enviando mensaje'
      console.error(e)

      currentChat.value.messages = currentChat.value.messages.filter((m) => m.id !== userMessage.id)
    } finally {
      sending.value = false
    }
  }

  async function createChat(title: string) {
    loading.value = true
    error.value = null
    try {
      const newChat = await ChatService.createChat(title)
      chats.value.unshift(newChat)
      return newChat
    } catch (e) {
      error.value = 'Error creando chat'
      console.error(e)
      return null
    } finally {
      loading.value = false
    }
  }
  async function deleteChat(chatId: number) {
    loading.value = true
    error.value = null
    try {
      await ChatService.deleteChat(chatId)
      chats.value = chats.value.filter((chat) => chat.id !== chatId)
      if (currentChat.value?.id === chatId) {
        currentChat.value = null
      }
    } catch (e) {
      error.value = 'Error eliminando chat'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  return {
    chats,
    currentChat,
    loading,
    error,
    sending,
    loadChats,
    loadChat,
    sendMessage,
    createChat,
    deleteChat,
  }
})
