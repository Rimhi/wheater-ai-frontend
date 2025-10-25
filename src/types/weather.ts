export interface WeatherData {
  latitude: number
  longitude: number
  elevation: number
  generationtime_ms: number
  utc_offset_seconds: number
  timezone: string
  timezone_abbreviation: string
  current: CurrentWeather
  hourly: HourlyWeather
  daily: DailyWeather
  hourly_units: WeatherUnits
  daily_units: WeatherUnits
}

export interface CurrentWeather {
  time: string
  temperature_2m: number
  relative_humidity_2m: number
  apparent_temperature: number
  is_day: number
  precipitation: number
  rain: number
  showers: number
  snowfall: number
  weather_code: number
  cloud_cover: number
  pressure_msl: number
  surface_pressure: number
  wind_speed_10m: number
  wind_direction_10m: number
  wind_gusts_10m: number
}

export interface HourlyWeather {
  time: string[]
  temperature_2m: number[]
  relative_humidity_2m: number[]
  apparent_temperature: number[]
  precipitation_probability: number[]
  precipitation: number[]
  rain: number[]
  showers: number[]
  snowfall: number[]
  weather_code: number[]
  cloud_cover: number[]
  pressure_msl: number[]
  surface_pressure: number[]
  wind_speed_10m: number[]
  wind_direction_10m: number[]
  wind_gusts_10m: number[]
  uv_index: number[]
}

export interface DailyWeather {
  time: string[]
  weather_code: number[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
  apparent_temperature_max: number[]
  apparent_temperature_min: number[]
  sunrise: string[]
  sunset: string[]
  daylight_duration: number[]
  sunshine_duration: number[]
  uv_index_max: number[]
  precipitation_sum: number[]
  rain_sum: number[]
  showers_sum: number[]
  snowfall_sum: number[]
  precipitation_hours: number[]
  precipitation_probability_max: number[]
  wind_speed_10m_max: number[]
  wind_gusts_10m_max: number[]
  wind_direction_10m_dominant: number[]
}

export interface WeatherUnits {
  temperature_2m: string
  relative_humidity_2m: string
  apparent_temperature: string
  precipitation_probability: string
  precipitation: string
  rain: string
  showers: string
  snowfall: string
  weather_code: string
  cloud_cover: string
  pressure_msl: string
  surface_pressure: string
  wind_speed_10m: string
  wind_direction_10m: string
  wind_gusts_10m: string
  uv_index: string
}

export interface WeatherLocation {
  name: string
  latitude: number
  longitude: number
  country: string
  timezone: string
}

export interface WeatherState {
  currentWeather: WeatherData | null
  location: WeatherLocation | null
  loading: boolean
  error: string | null
}
