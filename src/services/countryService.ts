import type { CountryData } from '@/types'

const BASE_URL = 'https://countries.dev/name/'

export async function fetchBothCountriesInfo(
  country1: string,
  country2: string,
): Promise<{ country1Info: CountryData; country2Info: CountryData } | null> {
  try {
    const [country1Info, country2Info] = await Promise.all([
      fetchCountryInfo(country1),
      fetchCountryInfo(country2),
    ])
    if (!country1Info || !country2Info) return null
    return { country1Info, country2Info }
  } catch (error) {
    console.error(error)
    return null
  }
}

async function fetchCountryInfo(country: string): Promise<CountryData | null> {
  const url = BASE_URL + country
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url} — status: ${response.status}`)
    }
    const [country] = await response.json()
    const countryInfo = {
      name: country.name,
      flag: country.flags.svg,
      capital: country.capital,
      timezones: country.timezones,
      languages: country.languages,
      callingCodes: country.callingCodes,
    }
    return countryInfo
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

export async function fetchAllCountries() {
  try {
    const response = await fetch('https://countries.dev/countries')
    if (!response.ok) {
      throw new Error(
        `Failed to fetch https://countries.dev/countries — status: ${response.status}`,
      )
    }
    const data = await response.json()
    return data.map((country: any) => ({
      name: country.name,
      flag: country.flags.svg,
      capital: country.capital,
      timezones: country.timezones,
      languages: country.languages,
      callingCodes: country.callingCodes,
    }))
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
