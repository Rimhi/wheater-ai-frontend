<template>
  <div class="w-64 h-screen bg-white border-r border-gray-200 flex flex-col">
    <!-- Logo -->
    <div class="p-6 border-b border-gray-200">
      <div class="flex items-center space-x-2">
        <div
          class="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center"
        >
          <LuCloudRain class="w-5 h-5 text-white" />
        </div>
        <span class="text-xl font-bold text-gray-800">Cuacane</span>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 p-4">
      <ul class="space-y-2">
        <li>
          <a
            href="#"
            class="flex items-center space-x-3 px-3 py-2 rounded-lg bg-blue-50 text-blue-600 font-medium"
          >
            <LuLayoutDashboard class="w-5 h-5" />
            <span>Dashboard</span>
          </a>
        </li>
        <li>
          <a
            href="#"
            class="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50"
          >
            <HiChatAlt2 />
            <span>Chat</span>
          </a>
        </li>
      </ul>
    </nav>

    <!-- Logout -->
    <div class="p-4 border-t border-gray-200 mt-auto">
      <a
        href="#"
        class="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50"
      >
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z"
            clip-rule="evenodd"
          />
        </svg>
        <span>Log Out</span>
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { LuLayoutDashboard } from 'vue-icons-plus/lu'
import { HiChatAlt2 } from 'vue-icons-plus/hi'
import { LuCloudRain } from 'vue-icons-plus/lu'
</script>
