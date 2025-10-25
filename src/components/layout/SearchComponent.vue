<template>
  <div class="flex-1 max-w-md">
    <div class="relative">
      <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <LuSearch class="h-5 w-5 text-gray-400" />
      </div>
      <input
        v-model="searchQuery"
        @input="handleSearch"
        @focus="showResults = true"
        @blur="handleBlur"
        type="text"
        placeholder="Busca una ciudad ..."
        class="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
      />

      <div v-if="weatherStore.loading" class="absolute inset-y-0 right-0 pr-3 flex items-center">
        <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
      </div>

      <div
        v-if="showResults && searchResults.length > 0"
        class="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto"
      >
        <div
          v-for="(location, index) in searchResults"
          :key="index"
          @click="selectLocation(location)"
          class="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
        >
          <div class="flex items-center justify-between">
            <div>
              <div class="font-medium text-gray-900">{{ location.name }}</div>
              <div class="text-sm text-gray-500">{{ location.country }}</div>
            </div>
            <div class="text-xs text-gray-400">
              {{ location.latitude.toFixed(2) }}, {{ location.longitude.toFixed(2) }}
            </div>
          </div>
        </div>
      </div>

      <div
        v-if="
          showResults &&
          searchResults.length === 0 &&
          searchQuery.length > 2 &&
          !weatherStore.loading
        "
        class="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg"
      >
        <div class="px-4 py-3 text-sm text-gray-500">No cities found for "{{ searchQuery }}"</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { LuSearch } from 'vue-icons-plus/lu'
import { useWeatherStore } from '@/stores/weatherStore'
import type { WeatherLocation } from '@/types/weather'

const weatherStore = useWeatherStore()

const searchQuery = ref('')
const searchResults = ref<WeatherLocation[]>([])
const showResults = ref(false)
let searchTimeout: number | null = null

const handleSearch = () => {
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }

  if (searchQuery.value.length < 3) {
    searchResults.value = []
    return
  }

  searchTimeout = setTimeout(async () => {
    try {
      const results = await weatherStore.searchLocation(searchQuery.value)
      searchResults.value = results
    } catch (error) {
      console.error('Error searching locations:', error)
      searchResults.value = []
    }
  }, 300)
}

const selectLocation = async (location: WeatherLocation) => {
  try {
    weatherStore.setLocation(location)
    await weatherStore.fetchWeatherData(location.latitude, location.longitude)
    searchQuery.value = location.name
    showResults.value = false
  } catch (error) {
    console.error('Error fetching weather for location:', error)
  }
}

const handleBlur = () => {
  setTimeout(() => {
    showResults.value = false
  }, 200)
}

watch(
  () => weatherStore.location,
  (newLocation) => {
    if (newLocation) {
      searchQuery.value = newLocation.name
    }
  },
  { immediate: true },
)
</script>
