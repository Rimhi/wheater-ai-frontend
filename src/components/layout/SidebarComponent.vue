<template>
  <div class="w-64 h-screen bg-white border-r border-gray-200 flex flex-col">
    <div class="p-6 border-b border-gray-200 shrink-0">
      <div class="flex items-center space-x-2">
        <div
          class="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center"
        >
          <LuCloudRain class="w-5 h-5 text-white" />
        </div>
        <span class="text-xl font-bold text-gray-800">Weather AI</span>
      </div>
    </div>
    <nav class="shrink-0 p-4">
      <ul class="space-y-2">
        <li>
          <router-link
            to="/"
            :class="[
              'flex items-center space-x-3 px-3 py-2 rounded-lg font-medium',
              { 'text-blue-600 bg-blue-50': route.name === 'home' },
              { 'text-gray-600 hover:bg-gray-50': route.name !== 'home' },
            ]"
          >
            <LuLayoutDashboard class="w-5 h-5" />
            <span>Dashboard</span>
          </router-link>
        </li>
        <li
          :class="[
            'flex justify-between font-medium',
            { 'text-blue-600 bg-blue-50': route.name === 'chat' },
            { 'text-gray-600 hover:bg-gray-50': route.name !== 'chat' },
          ]"
        >
          <router-link
            to="/chat"
            :class="['flex flex-1 items-center space-x-3 px-3 py-2 rounded-lg font-medium']"
          >
            <HiChatAlt2 />
            <span>Chat</span>
          </router-link>
          <button
            @click="createNewChat"
            class="p-2 rounded-lg bg-primary-500 hover:bg-primary-600 transition-colors duration-200 shadow-sm hover:shadow-md"
            title="Nueva conversación"
          >
            <PiPlus
              :class="[
                'font-medium',
                { 'text-blue-600': route.name === 'chat' },
                { 'text-gray-600': route.name !== 'chat' },
              ]"
            />
          </button>
        </li>
      </ul>
    </nav>
    <div class="flex-1 min-h-0 overflow-y-auto">
      <ChatList
        :chats="chatStore.chats"
        :current-chat-id="chatStore.currentChat?.id"
        @select="handleSelectChat"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { LuLayoutDashboard } from 'vue-icons-plus/lu'
import { HiChatAlt2 } from 'vue-icons-plus/hi'
import { LuCloudRain } from 'vue-icons-plus/lu'
import { useRoute, useRouter } from 'vue-router'
import ChatList from '../chat/ChatList.vue'
import { useChatStore } from '@/stores/chatStore'
import { ref } from 'vue'
import { PiPlus } from 'vue-icons-plus/pi'
const chatStore = useChatStore()
const route = useRoute()
const router = useRouter()
const showSidebar = ref(true)

function handleSelectChat(chatId: number) {
  router.push(`/chat/${chatId}`)
  if (window.innerWidth < 768) {
    showSidebar.value = false
  }
}

function createNewChat() {
  chatStore.currentChat = null
  router.push('/chat')
}
</script>
