<template>
  <div class="bg-white rounded-xl p-6 shadow-sm">
    <div class="flex justify-between items-start mb-4">
      <div>
        <h3 class="text-lg font-semibold text-gray-800">{{ title }}</h3>
        <p class="text-sm text-gray-600">{{ description }}</p>
        <p class="text-2xl font-bold text-gray-800">{{ value }}</p>
      </div>
      <div class="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
        <component :is="icon" class="w-8 h-8 text-blue-600" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  icon: Component
  title: string
  description: string
  value: string
}>()
</script>
