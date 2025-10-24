<script setup lang="ts">
import SidebarComponent from './components/layout/SidebarComponent.vue'
import HeaderComponent from './components/layout/HeaderComponent.vue'
import WeatherDashboard from './components/weather/WeatherDashboard.vue'
import ForecastSidebar from './components/weather/ForecastSidebar.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex">
    <!-- Fixed Sidebar -->
    <div class="fixed left-0 top-0 h-screen z-10">
      <SidebarComponent />
    </div>

    <!-- Main Content with Sidebar Offset -->
    <div class="flex-1 flex flex-col ml-64">
      <!-- Fixed Header -->
      <div class="fixed top-0 right-0 left-64 z-20">
        <HeaderComponent />
      </div>

      <!-- Dashboard Content with Header Offset -->
      <div class="flex mt-16">
        <!-- Weather Dashboard -->
        <div class="flex-1 p-6">
          <WeatherDashboard />
        </div>

        <!-- Forecast Sidebar -->
        <div class="w-80 bg-white border-l border-gray-200">
          <ForecastSidebar />
        </div>
      </div>
    </div>
  </div>
</template>
