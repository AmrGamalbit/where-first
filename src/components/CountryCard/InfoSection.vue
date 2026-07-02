<script setup lang="ts">
import type { CountryData } from '@/types'

const props = defineProps<{ country: CountryData }>()

const country = props.country
const languages = country.languages.map((l: any) => l.name).join(', ')
const callingCodes = country.callingCodes.map((code: string) => `+${code}`).join(', ')
</script>
<template>
  <div class="card-header">
    <img class="country-flag" :src="country.flag" :alt="`${country.name} flag`" />
    <div class="card-header-text">
      <h3 class="country-name">{{ country.name }}</h3>
      <p class="country-capital">{{ country.capital }}</p>
    </div>
  </div>
  <div class="country-meta">
    <p class="meta-item"><span>🗣️</span> {{ languages }}</p>
    <p class="meta-item"><span>🕐</span> {{ country.timezones.join(', ') }}</p>
    <p class="meta-item"><span>📞</span> {{ callingCodes }}</p>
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

.country-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 12px;
  margin-top: 12px;
  border-top: 1px solid var(--glass-border);
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  padding: 4px 12px;
  font-size: 0.8rem;
  color: var(--text-muted);
}
</style>
