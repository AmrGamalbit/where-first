<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchAllCountries } from '@/services/countryService'
import InfoSection from '@/components/CountryCard/InfoSection.vue'
import type { CountryData } from '@/types'

const isLoading = ref(true)
const countries = ref<CountryData[]>([])
onMounted(async () => {
  countries.value = await fetchAllCountries()
  isLoading.value = false
})
</script>

<template>
  <div class="countries-grid">
    <InfoSection v-for="country in countries" :key="country.name" :country="country" />
  </div>
</template>

<style scoped>
.countries-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 20px;
}
</style>
