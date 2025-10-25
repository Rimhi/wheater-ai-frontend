import type { WeatherData, WeatherLocation } from '@/types/weather'

const BASE_URL = import.meta.env.VITE_API_URL_WEATHER

const BASE_URL_GEOCODING = import.meta.env.VITE_API_URL_GEOCODING

export class WeatherService {
  static async getWeatherData(
    latitude: number,
    longitude: number,
    timezone: string = 'auto',
  ): Promise<WeatherData> {
    console.log({ latitude, longitude })
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      timezone,
      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'apparent_temperature',
        'is_day',
        'precipitation',
        'rain',
        'showers',
        'snowfall',
        'weather_code',
        'cloud_cover',
        'pressure_msl',
        'surface_pressure',
        'wind_speed_10m',
        'wind_direction_10m',
        'wind_gusts_10m',
      ].join(','),
      hourly: [
        'temperature_2m',
        'relative_humidity_2m',
        'apparent_temperature',
        'precipitation_probability',
        'precipitation',
        'rain',
        'showers',
        'snowfall',
        'weather_code',
        'cloud_cover',
        'pressure_msl',
        'surface_pressure',
        'wind_speed_10m',
        'wind_direction_10m',
        'wind_gusts_10m',
        'uv_index',
      ].join(','),
      daily: [
        'weather_code',
        'temperature_2m_max',
        'temperature_2m_min',
        'apparent_temperature_max',
        'apparent_temperature_min',
        'sunrise',
        'sunset',
        'daylight_duration',
        'sunshine_duration',
        'uv_index_max',
        'precipitation_sum',
        'rain_sum',
        'showers_sum',
        'snowfall_sum',
        'precipitation_hours',
        'precipitation_probability_max',
        'wind_speed_10m_max',
        'wind_gusts_10m_max',
        'wind_direction_10m_dominant',
      ].join(','),
      forecast_days: '7',
      language: 'es',
    })

    const response = await fetch(`${BASE_URL}/forecast?${params}`)

    if (!response.ok) {
      throw new Error(`Error buscando datos del clima: ${response.statusText}`)
    }

    return await response.json()
  }

  static async searchLocation(query: string): Promise<WeatherLocation[]> {
    const params = new URLSearchParams({
      name: query,
      count: '10',
      language: 'es',
      format: 'json',
    })

    const response = await fetch(`${BASE_URL_GEOCODING}/search?${params}`)

    if (!response.ok) {
      throw new Error(`Error buscando ubicación: ${response.statusText}`)
    }

    const data = await response.json()
    return data.results || []
  }

  static async getCurrentLocation(): Promise<{ latitude: number; longitude: number }> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocalización no es compatible con este navegador'))
        return
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          })
        },
        (error) => {
          reject(new Error(`Error geolocalización: ${error.message}`))
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
        },
      )
    })
  }

  static getWeatherDescription(code: number): string {
    const weatherCodes: Record<number, string> = {
      0: 'Cielo despejado',
      1: 'Mayormente despejado',
      2: 'Parcialmente nublado',
      3: 'Nublado',
      45: 'Neblina',
      48: 'Niebla con escarcha',
      51: 'Llovizna ligera',
      53: 'Llovizna moderada',
      55: 'Llovizna densa',
      56: 'Llovizna helada ligera',
      57: 'Llovizna helada densa',
      61: 'Lluvia ligera',
      63: 'Lluvia moderada',
      65: 'Lluvia fuerte',
      66: 'Lluvia helada ligera',
      67: 'Lluvia helada fuerte',
      71: 'Nevada ligera',
      73: 'Nevada moderada',
      75: 'Nevada fuerte',
      77: 'Granos de nieve',
      80: 'Chubascos ligeros',
      81: 'Chubascos moderados',
      82: 'Chubascos violentos',
      85: 'Chubascos de nieve ligeros',
      86: 'Chubascos de nieve fuertes',
      95: 'Tormenta eléctrica',
      96: 'Tormenta eléctrica con granizo ligero',
      99: 'Tormenta eléctrica con granizo fuerte',
    }

    return weatherCodes[code] || 'Desconocido'
  }

  static getWeatherIcon(code: number, isDay: boolean = true): string {
    if (code === 0) return isDay ? 'sun' : 'moon'
    if (code <= 3) return isDay ? 'cloud-sun' : 'cloud-moon'
    if (code === 45 || code === 48) return 'fog'
    if (code >= 51 && code <= 67) return 'cloud-rain'
    if (code >= 71 && code <= 77) return 'cloud-snow'
    if (code >= 80 && code <= 86) return 'cloud-rain'
    if (code >= 95) return 'cloud-lightning'

    return 'cloud'
  }
}
