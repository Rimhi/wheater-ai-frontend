<template>
  <div
    class="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-8 text-white relative overflow-hidden"
  >
    <div class="absolute top-0 right-0 w-32 h-32 opacity-20">
      <svg viewBox="0 0 100 100" class="w-full h-full">
        <circle cx="20" cy="20" r="2" fill="currentColor" />
        <circle cx="60" cy="30" r="1.5" fill="currentColor" />
        <circle cx="80" cy="60" r="1" fill="currentColor" />
        <circle cx="30" cy="80" r="2.5" fill="currentColor" />
      </svg>
    </div>

    <div v-if="weatherStore.loading" class="flex items-center justify-center h-64">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
    </div>

    <div v-else-if="weatherStore.currentWeather">
      <div class="flex justify-between items-start mb-6">
        <div class="flex items-center space-x-2">
          <LuMapPin class="w-5 h-5" />
          <span class="text-lg font-medium">
            {{ weatherStore.location?.name || 'Ubicacion desconocida' }}
          </span>
        </div>
        <div class="text-right">
          <div class="text-sm opacity-90">Hoy</div>
          <div class="text-sm opacity-90">{{ currentTime }}</div>
        </div>
      </div>

      <div class="flex items-center justify-between">
        <div>
          <div class="text-6xl font-light mb-2">
            {{ Math.round(weatherStore.currentTemperature) }}°
          </div>
          <div class="text-xl opacity-90">{{ weatherStore.currentWeatherDescription }}</div>
        </div>

        <div class="w-48">
          <div class="text-sm mb-2">Temperatura</div>
          <div class="h-16 bg-white bg-opacity-20 rounded-lg p-2">
            <svg viewBox="0 0 200 60" class="w-full h-full">
              <path :d="temperaturePath" stroke="white" stroke-width="2" fill="none" />
            </svg>
          </div>
          <div class="grid grid-cols-4 gap-2 mt-2 text-xs">
            <div>
              Morning<br />{{
                Math.round(
                  Array.isArray(weatherStore.todayForecast)
                    ? 0
                    : weatherStore.todayForecast?.maxTemp || 0,
                )
              }}°
            </div>
            <div>Afternoon<br />{{ Math.round(weatherStore.currentTemperature) }}°</div>
            <div>
              Evening<br />{{
                Math.round(
                  Array.isArray(weatherStore.todayForecast)
                    ? 0
                    : weatherStore.todayForecast?.maxTemp || 0,
                )
              }}°
            </div>
            <div>
              Night<br />{{
                Math.round(
                  Array.isArray(weatherStore.todayForecast)
                    ? 0
                    : weatherStore.todayForecast?.minTemp || 0,
                )
              }}°
            </div>
          </div>
        </div>
      </div>

      <div class="flex space-x-6 mt-8">
        <div class="flex items-center space-x-2">
          <LuGauge class="w-5 h-5" />
          <span class="text-sm">{{ Math.round(weatherStore.currentPressure) }}hpa</span>
        </div>
        <div class="flex items-center space-x-2">
          <LuCloudRain class="w-5 h-5" />
          <span class="text-sm">{{ Math.round(weatherStore.currentHumidity) }}%</span>
        </div>
        <div class="flex items-center space-x-2">
          <LuWind class="w-5 h-5" />
          <span class="text-sm">{{ Math.round(weatherStore.currentWindSpeed) }}km/h</span>
        </div>
      </div>
    </div>

    <div v-else-if="weatherStore.error" class="flex items-center justify-center h-64">
      <div class="text-center">
        <div class="text-lg mb-2">Error cargando datos del clima</div>
        <div class="text-sm opacity-75">{{ weatherStore.error }}</div>
        <button
          @click="weatherStore.getCurrentLocationWeather()"
          class="mt-4 px-4 py-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition"
        >
          Intentar Nuevamente
        </button>
      </div>
    </div>

    <div v-else class="flex items-center justify-center h-64">
      <div class="text-center">
        <div class="text-lg mb-2">No hemos podido obtener tu ubicacion</div>
        <button
          @click="weatherStore.getCurrentLocationWeather()"
          class="mt-4 px-4 py-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition"
        >
          Obtener el clima
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { LuMapPin, LuGauge, LuCloudRain, LuWind } from 'vue-icons-plus/lu'
import { useWeatherStore } from '@/stores/weatherStore'

const weatherStore = useWeatherStore()

const currentTime = computed(() => {
  return new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
})

const temperaturePath = computed(() => {
  if (!weatherStore.hourlyForecast.length) return 'M10,50 L190,50'

  const temps = weatherStore.hourlyForecast
    .slice(0, 8)
    .map((h) => h.temperature)
    .filter((t) => t !== undefined) as number[]
  if (temps.length === 0) return 'M10,50 L190,50'

  const min = Math.min(...temps)
  const max = Math.max(...temps)
  const range = max - min || 1

  return temps
    .map((temp, index) => {
      const x = 10 + (index * 180) / (temps.length - 1)
      const y = 50 - ((temp - min) / range) * 30
      return `${index === 0 ? 'M' : 'L'}${x},${y}`
    })
    .join(' ')
})

onMounted(() => {
  if (!weatherStore.currentWeather) {
    weatherStore.getCurrentLocationWeather()
  }
})
</script>
