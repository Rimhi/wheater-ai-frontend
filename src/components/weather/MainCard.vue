<template>
  <div
    class="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-8 text-white relative overflow-hidden"
  >
    <!-- Location and Time -->
    <div class="flex justify-between items-start mb-6">
      <div class="flex items-center space-x-2">
        <LuMapPin class="w-5 h-5" />
        <span class="text-lg font-medium">Gotham</span>
      </div>
      <div class="text-right">
        <div class="text-sm opacity-90">Today</div>
        <div class="text-sm opacity-90">00:32 PM</div>
      </div>
    </div>

    <!-- Main Temperature -->
    <div class="flex items-center justify-between">
      <div>
        <div class="text-6xl font-light mb-2">14°</div>
        <div class="text-xl opacity-90">Mostly Clear</div>
      </div>

      <!-- Temperature Chart -->
      <div class="w-48">
        <div class="text-sm mb-2">Temperature</div>
        <div class="h-16 bg-white bg-opacity-20 rounded-lg p-2">
          <svg viewBox="0 0 200 60" class="w-full h-full">
            <path
              d="M10,50 Q30,30 50,40 T90,35 T130,45 T170,25"
              stroke="white"
              stroke-width="2"
              fill="none"
            />
          </svg>
        </div>
        <div class="grid grid-cols-4 gap-2 mt-2 text-xs">
          <div>Morning<br />15°</div>
          <div>Afternoon<br />14°</div>
          <div>Evening<br />16°</div>
          <div>Night<br />12°</div>
        </div>
      </div>
    </div>

    <!-- Weather Stats -->
    <div class="flex space-x-6 mt-8">
      <div class="flex items-center space-x-2">
        <LuGauge class="w-5 h-5" />
        <span class="text-sm">720hpa</span>
      </div>
      <div class="flex items-center space-x-2">
        <LuCloudRain class="w-5 h-5" />
        <span class="text-sm">32%</span>
      </div>
      <div class="flex items-center space-x-2">
        <LuWind class="w-5 h-5" />
        <span class="text-sm">12km/h</span>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { LuMapPin, LuGauge, LuCloudRain, LuWind } from 'vue-icons-plus/lu'
</script>
