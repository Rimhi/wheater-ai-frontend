<template>
  <div class="h-full flex flex-col">
    <div class="p-6 border-b border-gray-200">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-semibold text-gray-800">Esta semana</h2>
      </div>
    </div>

    <div v-if="weatherStore.loading" class="flex items-center justify-center h-64">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>

    <div v-else-if="weatherStore.currentWeather">
      <div class="p-6 border-b border-gray-200">
        <div class="mb-4">
          <h3 class="text-sm font-medium text-gray-600 mb-2">Hoy</h3>
          <div class="bg-blue-50 rounded-lg p-3 mb-3">
            <div class="flex items-center justify-between">
              <span class="text-sm text-blue-600 font-medium">Ahora</span>
              <span class="text-lg font-bold text-blue-600"
                >{{ Math.round(weatherStore.currentTemperature) }}°</span
              >
            </div>
          </div>
          <div class="flex space-x-2 overflow-x-auto">
            <div
              v-for="(hour, index) in weatherStore.hourlyForecast.slice(0, 6)"
              :key="index"
              class="text-center flex-shrink-0"
            >
              <div class="text-xs text-gray-500">{{ formatHour(hour.time) }}</div>
              <div class="text-sm font-medium">{{ Math.round(hour.temperature || 0) }}°</div>
              <LuSun class="w-4 h-4 mx-auto text-yellow-500" />
            </div>
          </div>
        </div>
      </div>

      <div class="flex-1 p-6">
        <div class="space-y-4">
          <div
            v-for="(day, index) in weatherStore.weeklyForecast"
            :key="index"
            class="flex items-center justify-between py-2"
          >
            <div class="flex items-center space-x-3">
              <div class="text-sm font-medium text-gray-600">{{ formatDay(day.date) }}</div>
              <div class="text-xs text-gray-500">{{ formatDate(day.date) }}</div>
            </div>
            <div class="flex items-center space-x-3">
              <div class="text-lg font-semibold text-gray-800">
                {{ Math.round(day.maxTemp || 0) }}°
              </div>
              <LuSun class="w-6 h-6 text-yellow-500" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="weatherStore.error" class="flex items-center justify-center h-64">
      <div class="text-center p-6">
        <div class="text-sm text-gray-500 mb-2">Error cargando los datos del clima</div>
        <div class="text-xs text-gray-400">{{ weatherStore.error }}</div>
      </div>
    </div>

    <div v-else class="flex items-center justify-center h-64">
      <div class="text-center p-6">
        <div class="text-sm text-gray-500">No hay datos del clima disponibles</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { LuSun } from 'vue-icons-plus/lu'
import { useWeatherStore } from '@/stores/weatherStore'

const weatherStore = useWeatherStore()

const formatHour = (timeString: string) => {
  const date = new Date(timeString)
  return date.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

const formatDay = (dateString: string) => {
  const date = new Date(dateString)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  if (date.toDateString() === today.toDateString()) {
    return 'Hoy'
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return 'Mañana'
  } else {
    const stringDate = date.toLocaleDateString('es-ES', { weekday: 'long' })
    return stringDate[0]?.toUpperCase() + stringDate.substring(1)
  }
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('es-ES', {
    month: 'short',
    day: 'numeric',
  })
}
</script>
