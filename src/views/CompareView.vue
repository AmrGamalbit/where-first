<script setup lang="ts">
import { useRoute } from 'vue-router'
import SearchSection from '@/components/SearchSection.vue'
import { fetchBothCountries } from '@/services/countryService'
import { ref, onMounted, watch } from 'vue'

const route = useRoute()
const country1Info = ref(null)
const country2Info = ref(null)
async function loadCountries(country1: string, country2: string) {
  const result = await fetchBothCountries(country1, country2)
  if (!result) return
  country1Info.value = result.country1Info
  country2Info.value = result.country2Info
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
  <div class="cards-container">
    <div class="info">{{ country1Info }}</div>
    <div class="info">{{ country2Info }}</div>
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
  display: flex;
  gap: 20px;
  justify-content: center;
  align-items: center;
  padding: 10px;
}

.info {
  color: white;
}
</style>
