import { Country } from '@/types/country'

const API_BASE_URL = 'https://restcountries.com/v3.1'

export async function getAllCountries(): Promise<Country[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/all?fields=name,flags,population,region,capital,cca3`)
    if (!response.ok) {
      throw new Error('Failed to fetch countries')
    }
    return response.json()
  } catch (error) {
    console.error('Error fetching countries:', error)
    throw error
  }
}

export async function getCountryByCode(code: string): Promise<Country> {
  try {
    const response = await fetch(`${API_BASE_URL}/alpha/${code}`)
    if (!response.ok) {
      throw new Error('Failed to fetch country')
    }
    const countries = await response.json()
    return Array.isArray(countries) ? countries[0] : countries
  } catch (error) {
    console.error('Error fetching country:', error)
    throw error
  }
}

export async function getCountriesByCodes(codes: string[]): Promise<Country[]> {
  try {
    const codesString = codes.join(',')
    const response = await fetch(`${API_BASE_URL}/alpha?codes=${codesString}&fields=name,cca3`)
    if (!response.ok) {
      throw new Error('Failed to fetch countries')
    }
    return response.json()
  } catch (error) {
    console.error('Error fetching countries by codes:', error)
    throw error
  }
}

export async function searchCountries(query: string): Promise<Country[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/name/${query}?fields=name,flags,population,region,capital,cca3`)
    if (!response.ok) {
      if (response.status === 404) {
        return []
      }
      throw new Error('Failed to search countries')
    }
    return response.json()
  } catch (error) {
    console.error('Error searching countries:', error)
    return []
  }
}

export async function filterCountriesByRegion(region: string): Promise<Country[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/region/${region}?fields=name,flags,population,region,capital,cca3`)
    if (!response.ok) {
      throw new Error('Failed to filter countries')
    }
    return response.json()
  } catch (error) {
    console.error('Error filtering countries:', error)
    throw error
  }
}

