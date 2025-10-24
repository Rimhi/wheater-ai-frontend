<template>
  <div class="h-full flex flex-col">
    <!-- Header -->
    <div class="p-6 border-b border-gray-200">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-semibold text-gray-800">This Week</h2>
      </div>
    </div>

    <!-- Today's Forecast -->
    <div class="p-6 border-b border-gray-200">
      <div class="mb-4">
        <h3 class="text-sm font-medium text-gray-600 mb-2">Today</h3>
        <div class="bg-blue-50 rounded-lg p-3 mb-3">
          <div class="flex items-center justify-between">
            <span class="text-sm text-blue-600 font-medium">Now</span>
            <span class="text-lg font-bold text-blue-600">24°</span>
          </div>
        </div>
        <div class="flex space-x-2">
          <div class="text-center">
            <div class="text-xs text-gray-500">01PM</div>
            <div class="text-sm font-medium">26°</div>
            <LuSun class="w-4 h-4 mx-auto text-yellow-500" />
          </div>
          <div class="text-center">
            <div class="text-xs text-gray-500">02PM</div>
            <div class="text-sm font-medium">25°</div>
            <LuSun class="w-4 h-4 mx-auto text-yellow-500" />
          </div>
          <div class="text-center">
            <div class="text-xs text-gray-500">03PM</div>
            <div class="text-sm font-medium">25°</div>
            <LuSun class="w-4 h-4 mx-auto text-yellow-500" />
          </div>
        </div>
      </div>
    </div>

    <!-- Weekly Forecast -->
    <div class="flex-1 p-6">
      <div class="space-y-4">
        <!-- Tomorrow -->
        <div class="flex items-center justify-between py-2">
          <div class="flex items-center space-x-3">
            <div class="text-sm font-medium text-gray-600">Tomorrow</div>
            <div class="text-xs text-gray-500">12 Apr</div>
          </div>
          <div class="flex items-center space-x-3">
            <div class="text-lg font-semibold text-gray-800">16°</div>
            <LuSun class="w-6 h-6 text-yellow-500" />
          </div>
        </div>

        <!-- Monday -->
        <div class="flex items-center justify-between py-2">
          <div class="flex items-center space-x-3">
            <div class="text-sm font-medium text-gray-600">Monday</div>
            <div class="text-xs text-gray-500">13 Apr</div>
          </div>
          <div class="flex items-center space-x-3">
            <div class="text-lg font-semibold text-gray-800">15°</div>
            <LuSun class="w-6 h-6 text-yellow-500" />
          </div>
        </div>

        <!-- Tuesday -->
        <div class="flex items-center justify-between py-2">
          <div class="flex items-center space-x-3">
            <div class="text-sm font-medium text-gray-600">Tuesday</div>
            <div class="text-xs text-gray-500">14 Apr</div>
          </div>
          <div class="flex items-center space-x-3">
            <div class="text-lg font-semibold text-gray-800">14°</div>
            <LuSun class="w-6 h-6 text-yellow-500" />
          </div>
        </div>

        <!-- Wednesday -->
        <div class="flex items-center justify-between py-2">
          <div class="flex items-center space-x-3">
            <div class="text-sm font-medium text-gray-600">Wednesday</div>
            <div class="text-xs text-gray-500">15 Apr</div>
          </div>
          <div class="flex items-center space-x-3">
            <div class="text-lg font-semibold text-gray-800">14°</div>
            <LuCloudy class="w-6 h-6 text-gray-500" />
          </div>
        </div>

        <!-- Thursday -->
        <div class="flex items-center justify-between py-2">
          <div class="flex items-center space-x-3">
            <div class="text-sm font-medium text-gray-600">Thursday</div>
            <div class="text-xs text-gray-500">16 Apr</div>
          </div>
          <div class="flex items-center space-x-3">
            <div class="text-lg font-semibold text-gray-800">16°</div>
            <LuSun class="w-6 h-6 text-yellow-500" />
          </div>
        </div>

        <!-- Friday -->
        <div class="flex items-center justify-between py-2">
          <div class="flex items-center space-x-3">
            <div class="text-sm font-medium text-gray-600">Friday</div>
            <div class="text-xs text-gray-500">17 Apr</div>
          </div>
          <div class="flex items-center space-x-3">
            <div class="text-lg font-semibold text-gray-800">16°</div>
            <LuSun class="w-6 h-6 text-yellow-500" />
          </div>
        </div>

        <!-- Saturday -->
        <div class="flex items-center justify-between py-2">
          <div class="flex items-center space-x-3">
            <div class="text-sm font-medium text-gray-600">Saturday</div>
            <div class="text-xs text-gray-500">18 Apr</div>
          </div>
          <div class="flex items-center space-x-3">
            <div class="text-lg font-semibold text-gray-800">12°</div>
            <LuCloud class="w-6 h-6 text-blue-500" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { LuSun, LuCloudy, LuCloud } from 'vue-icons-plus/lu'
</script>
