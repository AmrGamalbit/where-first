<script setup lang="ts">
import { useRoute } from 'vue-router'
import { fetchBothCountriesInfo } from '@/services/countryService'
import { fetchBothCountriesWeather } from '@/services/weatherService'
import { ref, watch } from 'vue'
import SearchSection from '@/components/SearchSection.vue'
import CountryCard from '@/components/CountryCard.vue'
import type { CountryData } from '@/types'

const route = useRoute()
const country1Info = ref<CountryData | null>(null)
const country2Info = ref<CountryData | null>(null)
async function loadCountries(country1: string, country2: string) {
  const countriesInfo = await fetchBothCountriesInfo(country1, country2)
  const countriesWeather = await fetchBothCountriesWeather(
    countriesInfo?.country1Info?.capital,
    countriesInfo?.country2Info?.capital,
  )
  console.log(countriesWeather)
  if (!countriesInfo) return
  country1Info.value = countriesInfo.country1Info
  country2Info.value = countriesInfo.country2Info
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
  <div class="cards-container" v-if="country1Info && country2Info">
    <CountryCard :data="country1Info" />
    <CountryCard :data="country2Info" />
  </div>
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
}
</style>
