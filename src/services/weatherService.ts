import type { WeatherData } from '@/types'

const SEARCH_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'
const ARCHIVE_URL = 'https://archive-api.open-meteo.com/v1/archive'

export async function fetchBothCountriesWeather(
  country1: string,
  country2: string,
): Promise<{ country1Weather: WeatherData; country2Weather: WeatherData } | null> {
  try {
    const [country1Weather, country2Weather] = await Promise.all([
      fetchCountryWeather(country1),
      fetchCountryWeather(country2),
    ])
    if (!country1Weather || !country2Weather) return null
    return { country1Weather, country2Weather }
  } catch (error) {
    console.error(error)
    return null
  }
}

async function fetchCountryWeather(capital: string): Promise<WeatherData | null> {
  const coords = await getCityCoordinates(capital)
  if (!coords) return null
  const { lat, lon } = coords
  const [todayWeather, averageWeather] = await Promise.all([
    fetchCountryTodayWeather(lat, lon),
    fetchCountryAverageWeather(lat, lon),
  ])
  if (!todayWeather || !averageWeather) return null
  return { current: todayWeather.current, today: todayWeather.today, climate: averageWeather }
}

async function fetchCountryTodayWeather(lat: string, lon: string) {
  const url =
    `${FORECAST_URL}?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,weathercode,windspeed_10m,relative_humidity_2m,apparent_temperature,uv_index,is_day` +
    `&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,uv_index_max,windspeed_10m_max` +
    `&forecast_days=1` +
    `&timezone=auto`
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url} — status: ${response.status}`)
    }
    const data = await response.json()

    return {
      current: {
        temp: data.current.temperature_2m,
        feelsLike: data.current.apparent_temperature,
        weathercode: data.current.weathercode,
        windspeed: data.current.windspeed_10m,
        humidity: data.current.relative_humidity_2m,
        uvIndex: data.current.uv_index,
        isDay: data.current.is_day,
      },
      today: {
        max: data.daily.temperature_2m_max[0],
        min: data.daily.temperature_2m_min[0],
        precipitation: data.daily.precipitation_sum[0],
        maxWind: data.daily.windspeed_10m_max[0],
        maxUv: data.daily.uv_index_max[0],
      },
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
      return null
    } else {
      console.error('An unexpected error occurred', error)
      return null
    }
  }
}

async function fetchCountryAverageWeather(lat: string, lon: string) {
  const url = `${ARCHIVE_URL}?latitude=${lat}&longitude=${lon}&start_date=2024-01-01&end_date=2024-12-31&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url} — status: ${response.status}`)
    }
    const data = await response.json()
    const monthly: Record<string, number[]> = {}
    const daily = data.daily
    daily.time.forEach((date: string, i: number) => {
      const month = new Date(date).toLocaleString('en', { month: 'long' })
      const avg = (daily.temperature_2m_max[i] + daily.temperature_2m_min[i]) / 2
      if (!monthly[month]) monthly[month] = []
      monthly[month].push(avg)
    })
    const monthlyAverages = Object.fromEntries(
      Object.entries(monthly).map(([month, temps]) => [
        month,
        Math.round(temps.reduce((a: number, b: number) => a + b, 0) / temps.length),
      ]),
    )
    return monthlyAverages
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
      return null
    } else {
      console.error('An unexpected error occurred', error)
      return null
    }
  }
}

async function getCityCoordinates(city: string) {
  const url = `${SEARCH_URL}?name=${city}&count=1`
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url} — status: ${response.status}`)
    }
    const data = await response.json()
    const lat = data.results[0].latitude
    const lon = data.results[0].longitude
    return { lat, lon }
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
      return null
    } else {
      console.error('An unexpected error occurred', error)
      return null
    }
  }
}
