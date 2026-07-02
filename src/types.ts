export interface CountryData {
  name: string
  flag: string
  capital: string
  timezones: string[]
  languages: string[]
  callingCodes: string[]
}

interface CurrentWeather {
  feelsLike: number
  humidity: number
  isDay: number
  temp: number
  uvIndex: number
  weathercode: number
  windspeed: number
}

interface TodayWeather {
  max: number
  maxUv: number
  maxWind: number
  min: number
  precipitation: number
}

export interface WeatherData {
  current: CurrentWeather
  today: TodayWeather
  climate: Record<string, number>
}

export interface DestinationData {
  country: CountryData
  weather: WeatherData
}
