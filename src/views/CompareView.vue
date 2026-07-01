<script setup lang="ts">
import { useRoute } from 'vue-router'
import SearchSection from '@/components/SearchSection.vue'

const route = useRoute()
const country1 = (route.query.country1 as string) ?? ''
const country2 = (route.query.country2 as string) ?? ''
</script>

<template>
  <div class="compare-header">
    <h1 class="compare-title">Compare Destinations</h1>
    <p class="compare-subtitle">Find your perfect next trip</p>
  </div>
  <SearchSection :initial1="country1" :initial2="country2" />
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
</style>
