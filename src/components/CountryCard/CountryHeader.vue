<script setup lang="ts">
import type { CountryData } from '@/types'

const props = defineProps<{ country: CountryData }>()

const country = props.country
</script>
<template>
  <div class="card-header">
    <img class="country-flag" :src="country.flag" :alt="`${country.name} flag`" />
    <div class="card-header-text">
      <h3 class="country-name">{{ country.name }}</h3>
      <p class="country-capital">{{ country.capital }}</p>
    </div>
  </div>
</template>

<style scoped>
.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.card-header-text {
  display: flex;
  gap: 4px;
  flex-direction: column;
}

.country-flag {
  width: 60px;
  height: auto;
  border-radius: 4px;
}

.country-name {
  font-size: 1.5rem;
  color: var(--text-primary);
}

.country-capital {
  font-size: 0.8rem;
  color: var(--text-muted);
  padding-left: 5px;
}
</style>
