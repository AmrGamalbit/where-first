<script setup>
import { ref } from 'vue'

const isVisible = ref(false)

setTimeout(() => {
  isVisible.value = true
}, 500)
</script>
<template>
  <section>
    <Transition name="bounce">
      <h1 class="hero-title" v-if="isVisible">Where will you go <span>first?</span></h1>
    </Transition>
    <Transition name="bounce" style="transition-delay: 0.5s">
      <p class="hero-subtitle" v-if="isVisible">
        Compare destinations by weather, cost, and travel conditions — and start packing.
      </p>
    </Transition>
    <Transition name="bounce" style="transition-delay: 0.8s">
      <p class="hero-hint" v-if="isVisible">
        No more <span>"I don't know, where do you want to go?"</span>
      </p>
    </Transition>
  </section>
</template>

<style scoped>
section {
  border-radius: 40px;
  height: fit-content;
  width: 100%;
  max-width: 700px;
  padding: 60px 40px;
  margin: 80px auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.hero-title span {
  color: var(--accent-primary);
}

.hero-subtitle {
  color: white;
  font-size: 1.1rem;
  text-align: center;
}

.hero-hint {
  color: whitesmoke;
  font-size: 0.8rem;
}

.hero-hint span {
  color: var(--accent-primary);
  font-weight: 500;
  font-style: italic;
}

.bounce-enter-active {
  transition: all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.bounce-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 1, 1);
}

.bounce-enter-from {
  opacity: 0;
  transform: translateY(24px) scale(0.97);
}

.bounce-leave-to {
  opacity: 0;
  transform: translateY(-16px) scale(0.97);
}
</style>
