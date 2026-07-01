<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps<{ initial1?: string; initial2?: string }>(), {
  initial1: '',
  initial2: '',
})
const country1 = ref(props.initial1)
const country2 = ref(props.initial2)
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
