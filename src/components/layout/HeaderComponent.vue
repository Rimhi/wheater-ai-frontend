<template>
  <header class="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
    <div class="flex items-center justify-between">
      <SearchComponent />
      <div class="flex items-center space-x-4">
        <button class="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
          <LuRefreshCcw />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import SearchComponent from './SearchComponent.vue'
import { LuRefreshCcw } from 'vue-icons-plus/lu'
</script>
