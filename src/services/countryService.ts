const BASE_URL = 'https://countries.dev/name/'

export async function fetchBothCountriesInfo(country1: string, country2: string) {
  try {
    const [country1Info, country2Info] = await Promise.all([
      fetchCountryInfo(country1),
      fetchCountryInfo(country2),
    ])
    return { country1Info, country2Info }
  } catch (error) {
    console.error(error)
  }
}

async function fetchCountryInfo(country: string) {
  const url = BASE_URL + country
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url} — status: ${response.status}`)
    }
    const [country] = await response.json()
    const countryInfo = { name: country.name, flag: country.flags.svg, capital: country.capital }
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
