<script setup lang="ts">
import WeatherDashboard from '@/components/weather/WeatherDashboard.vue'
import ForecastSidebar from '@/components/weather/ForecastSidebar.vue'
</script>
<template>
  <div class="flex">
    <div class="flex-1 p-6">
      <WeatherDashboard />
    </div>

    <div class="w-80 bg-white border-l border-gray-200">
      <ForecastSidebar />
    </div>
  </div>
</template>
