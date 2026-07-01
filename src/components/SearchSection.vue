<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const country1 = ref((route.query.country1 as string) ?? '')
const country2 = ref((route.query.country2 as string) ?? '')
</script>
<template>
  <section>
    <input type="text" placeholder="e.g. France" class="search-input" v-model="country1" />
    <p class="vs-text">vs</p>
    <input type="text" placeholder="e.g. Japan" class="search-input" v-model="country2" />
    <RouterLink :to="{ path: '/compare', query: { country1, country2 } }" class="search-btn"
      >Compare</RouterLink
    >
  </section>
</template>

<style scoped>
section {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;
  gap: 20px;
  width: 100%;
  max-width: 750px;
  margin: 0 auto;
}

.search-input {
  background-color: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 50px;
  backdrop-filter: var(--glass-blur);
  min-height: 50px;
  padding: 10px;
  padding-left: 20px;
  color: var(--text-primary);
  outline: none;
  font-size: 1rem;
  width: 100%;
  max-width: 250px;
}

.search-input:focus {
  box-shadow: 0 0 12px var(--accent-glow);
}

.vs-text {
  color: var(--accent-primary);
  font-weight: 600;
}

.search-btn {
  color: #0d1117;
  background: linear-gradient(135deg, var(--accent-secondary), var(--accent-primary));
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  text-decoration: none;
  padding: 10px 20px;
  border-radius: 50px;
  min-height: 50px;
}
</style>
