<template>
  <div class="space-y-6">
    <MainCard />

    <!-- Weather Details Grid -->
    <div class="grid grid-cols-2 gap-6">
      <!-- Wind Card -->
      <DescriptionCard :icon="LuWind" title="Wind" description="Today wind speed" value="12km/h" />

      <!-- Rain Chance Card -->
      <DescriptionCard
        :icon="LuCloudRain"
        title="Rain Chance"
        description="Today rain chance"
        value="24%"
      />

      <!-- Pressure Card -->
      <DescriptionCard
        :icon="LuGauge"
        title="Pressure"
        description="Today Pressure"
        value="720 hpa"
      />

      <!-- UV Index Card -->
      <DescriptionCard :icon="LuSun" title="UV Index" description="Today UV Index" value="2" />
    </div>
  </div>
</template>

<script setup lang="ts">
import MainCard from './MainCard.vue'
import DescriptionCard from './DescriptionCard.vue'
import { LuWind, LuCloudRain, LuGauge, LuSun } from 'vue-icons-plus/lu'
</script>
