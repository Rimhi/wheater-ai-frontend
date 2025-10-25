<script setup lang="ts">
import SidebarComponent from '@/components/layout/SidebarComponent.vue'
import HeaderComponent from '@/components/layout/HeaderComponent.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen min-w-screen bg-gray-50 flex">
    <div class="fixed left-0 top-0 h-screen z-10">
      <SidebarComponent />
    </div>

    <div class="flex flex-col ml-64">
      <div class="fixed top-0 right-0 left-64 z-20">
        <HeaderComponent />
      </div>
    </div>
    <div class="flex-1 mt-16">
      <RouterView />
    </div>
  </div>
</template>
