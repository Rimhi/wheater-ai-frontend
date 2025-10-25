<template>
  <header class="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
    <div class="flex items-center justify-between">
      <SearchComponent />
      <div class="flex items-center space-x-4">
        <button
          @click="handleRefresh"
          :disabled="weatherStore.loading"
          class="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          :class="{ 'animate-spin': weatherStore.loading }"
        >
          <LuRefreshCcw class="w-5 h-5" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import SearchComponent from './SearchComponent.vue'
import { LuRefreshCcw } from 'vue-icons-plus/lu'
import { useWeatherStore } from '@/stores/weatherStore'

const weatherStore = useWeatherStore()

const handleRefresh = async () => {
  if (weatherStore.loading) return

  try {
    if (weatherStore.location) {
      // Refresh current location weather
      await weatherStore.fetchWeatherData(
        weatherStore.location.latitude,
        weatherStore.location.longitude,
      )
    } else {
      // Get current location weather
      await weatherStore.getCurrentLocationWeather()
    }
  } catch (error) {
    console.error('Error refreshing weather data:', error)
  }
}
</script>
