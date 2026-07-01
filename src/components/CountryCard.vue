<script setup lang="ts">
import type { CountryData } from '@/types'

const props = defineProps<{ data: CountryData }>()
</script>
<template>
  <div class="country-card">
    <div class="card-header">
      <img class="country-flag" :src="props.data.flag" :alt="`${props.data.flag} flag`" />
      <div class="card-header-text">
        <h3 class="country-name">{{ props.data.name }}</h3>
        <p class="country-capital">{{ props.data.capital }}</p>
      </div>
    </div>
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
