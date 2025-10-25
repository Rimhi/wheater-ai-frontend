import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { WeatherData, WeatherLocation } from '@/types/weather'
import { WeatherService } from '../services/weatherService'
import { GeoLocationService } from '../services/geolocationService'

export const useWeatherStore = defineStore('weather', () => {
  const currentWeather = ref<WeatherData | null>(null)
  const location = ref<WeatherLocation | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const currentTemperature = computed(() => {
    return currentWeather.value?.current?.temperature_2m || 0
  })

  const currentHumidity = computed(() => {
    return currentWeather.value?.current?.relative_humidity_2m || 0
  })

  const currentPressure = computed(() => {
    return currentWeather.value?.current?.pressure_msl || 0
  })

  const currentWindSpeed = computed(() => {
    return currentWeather.value?.current?.wind_speed_10m || 0
  })

  const currentUVIndex = computed(() => {
    return currentWeather.value?.hourly?.uv_index?.[0] || 0
  })

  const currentWeatherDescription = computed(() => {
    if (!currentWeather.value?.current?.weather_code) return 'Unknown'
    return WeatherService.getWeatherDescription(currentWeather.value.current.weather_code)
  })

  const currentWeatherIcon = computed(() => {
    if (!currentWeather.value?.current?.weather_code) return 'cloud'
    const isDay = currentWeather.value.current.is_day === 1
    return WeatherService.getWeatherIcon(currentWeather.value.current.weather_code, isDay)
  })

  const todayForecast = computed(() => {
    if (!currentWeather.value?.daily) return []

    const today = currentWeather.value.daily.time[0]
    const todayIndex = currentWeather.value.daily.time.findIndex((time) => time === today)

    return {
      maxTemp: currentWeather.value.daily.temperature_2m_max[todayIndex],
      minTemp: currentWeather.value.daily.temperature_2m_min[todayIndex],
      weatherCode: currentWeather.value.daily.weather_code[todayIndex],
      precipitation: currentWeather.value.daily.precipitation_sum[todayIndex],
      windSpeed: currentWeather.value.daily.wind_speed_10m_max[todayIndex],
      uvIndex: currentWeather.value.daily.uv_index_max[todayIndex],
    }
  })

  const weeklyForecast = computed(() => {
    if (!currentWeather.value?.daily) return []

    return currentWeather.value.daily.time.map((time, index) => ({
      date: time,
      maxTemp: currentWeather.value!.daily.temperature_2m_max[index],
      minTemp: currentWeather.value!.daily.temperature_2m_min[index],
      weatherCode: currentWeather.value!.daily.weather_code[index],
      precipitation: currentWeather.value!.daily.precipitation_sum[index],
      windSpeed: currentWeather.value!.daily.wind_speed_10m_max[index],
      uvIndex: currentWeather.value!.daily.uv_index_max[index],
    }))
  })

  const hourlyForecast = computed(() => {
    if (!currentWeather.value?.hourly) return []

    return currentWeather.value.hourly.time.slice(0, 24).map((time, index) => ({
      time,
      temperature: currentWeather.value!.hourly.temperature_2m[index],
      weatherCode: currentWeather.value!.hourly.weather_code[index],
      precipitation: currentWeather.value!.hourly.precipitation[index],
      windSpeed: currentWeather.value!.hourly.wind_speed_10m[index],
    }))
  })

  const fetchWeatherData = async (latitude: number, longitude: number, timezone?: string) => {
    loading.value = true
    error.value = null

    try {
      const weatherData = await WeatherService.getWeatherData(latitude, longitude, timezone)
      const cityValue = await GeoLocationService.reverseGeocode(latitude, longitude)
      console.log(location.value)
      if (!location.value) {
        location.value = {
          latitude,
          longitude,
          name: cityValue,
          country: '',
          timezone: '',
        }
      }
      currentWeather.value = weatherData
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error obteniendo datos del clima'
      console.error('Error obteniendo datos del clima:', err)
    } finally {
      loading.value = false
    }
  }

  const searchLocation = async (query: string): Promise<WeatherLocation[]> => {
    try {
      return await WeatherService.searchLocation(query)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error buscando ubicación'
      console.error('Error buscando ubicación:', err)
      return []
    }
  }

  const setLocation = (newLocation: WeatherLocation) => {
    location.value = newLocation
  }

  const getCurrentLocationWeather = async () => {
    try {
      const coords = await WeatherService.getCurrentLocation()
      await fetchWeatherData(coords.latitude, coords.longitude)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error obteniendo ubicación actual'
      console.error('Error obteniendo ubicación actual:', err)
    }
  }

  const clearError = () => {
    error.value = null
  }

  return {
    currentWeather,
    location,
    loading,
    error,

    currentTemperature,
    currentHumidity,
    currentPressure,
    currentWindSpeed,
    currentUVIndex,
    currentWeatherDescription,
    currentWeatherIcon,
    todayForecast,
    weeklyForecast,
    hourlyForecast,

    fetchWeatherData,
    searchLocation,
    setLocation,
    getCurrentLocationWeather,
    clearError,
  }
})
