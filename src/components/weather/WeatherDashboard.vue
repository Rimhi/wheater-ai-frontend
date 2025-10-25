<template>
  <div class="space-y-6">
    <MainCard />

    <!-- Weather Details Grid -->
    <div class="grid grid-cols-2 gap-6">
      <!-- Wind Card -->
      <DescriptionCard
        :icon="LuWind"
        title="Viento"
        description="Velocidad del viento hoy"
        :value="`${Math.round(weatherStore.currentWindSpeed)}km/h`"
      />

      <!-- Rain Chance Card -->
      <DescriptionCard
        :icon="LuCloudRain"
        title="Probabilidad de lluvia"
        description="Probabilidades de lluvia hoy"
        :value="`${Math.round(weatherStore.currentHumidity)}%`"
      />

      <!-- Pressure Card -->
      <DescriptionCard
        :icon="LuGauge"
        title="Presion"
        description="Presion hoy"
        :value="`${Math.round(weatherStore.currentPressure)} hpa`"
      />

      <!-- UV Index Card -->
      <DescriptionCard
        :icon="LuSun"
        title="Rayos UV "
        description="Indice de rayos UV hoy"
        :value="`${Math.round(weatherStore.currentUVIndex)}`"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import MainCard from './MainCard.vue'
import DescriptionCard from './DescriptionCard.vue'
import { LuWind, LuCloudRain, LuGauge, LuSun } from 'vue-icons-plus/lu'
import { useWeatherStore } from '@/stores/weatherStore'

const weatherStore = useWeatherStore()
</script>
