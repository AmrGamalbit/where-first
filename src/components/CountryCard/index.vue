<script setup lang="ts">
import type { DestinationData } from '@/types'
import CountryHeader from './CountryHeader.vue'
import WeatherSection from './WeatherSection.vue'

const props = defineProps<{ data: DestinationData }>()

const country = props.data.country
const weather = props.data.weather
</script>
<template>
  <div class="country-card">
    <CountryHeader :country="country" />
    <WeatherSection :weather="weather" />
  </div>
</template>

<style scoped>
.country-card {
  background-color: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 50px;
  backdrop-filter: var(--glass-blur);
  padding: 20px;
  display: flex;
  flex-direction: column;
}
</style>
