<script setup lang="ts">
import { useRoute } from 'vue-router'
import { fetchBothCountriesInfo } from '@/services/countryService'
import { fetchBothCountriesWeather } from '@/services/weatherService'
import { ref, watch } from 'vue'
import SearchSection from '@/components/SearchSection.vue'
import CountryCard from '@/components/CountryCard/index.vue'
import SkeletonCard from '@/components/SkeletonCard.vue'
import HowItWorks from '@/components/HowItWorks.vue'
import type { DestinationData } from '@/types'

const route = useRoute()
const country1Data = ref<DestinationData | null>(null)
const country2Data = ref<DestinationData | null>(null)
const isLoading = ref(false)
const hasSearched = ref(false)
async function loadCountries(country1: string, country2: string) {
  if (!country1 || !country2) return
  isLoading.value = true
  hasSearched.value = true
  country1Data.value = null
  country2Data.value = null
  try {
    const countriesInfo = await fetchBothCountriesInfo(country1, country2)
    if (!countriesInfo) return
    const countriesWeather = await fetchBothCountriesWeather(
      countriesInfo.country1Info?.capital,
      countriesInfo.country2Info?.capital,
    )
    if (!countriesWeather) return
    country1Data.value = {
      country: countriesInfo.country1Info,
      weather: countriesWeather.country1Weather,
    }
    country2Data.value = {
      country: countriesInfo.country2Info,
      weather: countriesWeather.country2Weather,
    }
  } catch (error) {
    console.log(error)
  } finally {
    isLoading.value = false
  }
}

watch(
  () => route.query,
  (newQuery) => {
    const country1 = (newQuery.country1 as string) ?? ''
    const country2 = (newQuery.country2 as string) ?? ''
    loadCountries(country1, country2)
  },
  { immediate: true },
)
</script>

<template>
  <div class="compare-header">
    <h1 class="compare-title">Compare Destinations</h1>
    <p class="compare-subtitle">Find your perfect next trip</p>
  </div>
  <SearchSection />
  <div class="cards-container" v-if="isLoading"><SkeletonCard /> <SkeletonCard /></div>
  <div class="cards-container" v-else-if="country1Data && country2Data">
    <CountryCard :data="country1Data" />
    <CountryCard :data="country2Data" />
  </div>
  <div class="error-state" v-else-if="hasSearched">
    <p>Something went wrong. Please try again.</p>
  </div>
  <HowItWorks v-else />
</template>

<style scoped>
.compare-header {
  text-align: center;
  padding: 40px 0px 20px;
}

.compare-title {
  color: var(--text-primary);
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.compare-subtitle {
  color: var(--text-muted);
  font-size: 1rem;
}

.cards-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  max-width: 900px;
  margin: 20px auto;
  align-items: start;
}

.error-state {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px 20px;
  font-size: 1.5rem;
  color: #d32f2f;
}
</style>
