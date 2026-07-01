<script setup lang="ts">
import {
  MagnifyingGlassIcon,
  PresentationChartBarIcon,
  CheckBadgeIcon,
} from '@heroicons/vue/16/solid'

const steps = [
  {
    id: 1,
    icon: MagnifyingGlassIcon,
    title: 'Enter two countries',
    desc: 'Type any two destinations you have in mind.',
  },
  {
    id: 2,
    icon: PresentationChartBarIcon,
    title: 'We fetch the data',
    desc: 'Weather, cost, and travel conditions pulled in seconds.',
  },
  {
    id: 3,
    icon: CheckBadgeIcon,
    title: 'You decide',
    desc: 'Compare side by side and pick your next adventure.',
  },
]
</script>
<template>
  <section>
    <TransitionGroup name="fade" tag="div" class="steps-container" appear>
      <div
        v-for="step in steps"
        :key="step.id"
        class="step"
        :style="{ transitionDelay: `${1 + step.id * 0.2}s` }"
      >
        <div class="step-header">
          <div class="step-icon-wrapper">
            <component class="step-icon" :is="step.icon" />
          </div>
          <h3 class="step-title">{{ step.title }}</h3>
        </div>
        <p class="step-desc">{{ step.desc }}</p>
      </div>
    </TransitionGroup>
  </section>
</template>

<style scoped>
.steps-container {
  width: 100%;
  max-width: 900px;
  padding: 60px 20px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  margin: 0 auto;
}

.step {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.step-header {
  display: flex;
  gap: 6px;
  align-items: center;
}

.step-icon-wrapper {
  border-radius: 50%;
  background-color: var(--glass-bg);
  padding: 5px;
  border: 1px solid var(--accent-primary);
  box-shadow: 0 0 16px var(--accent-glow);
  display: flex;
  justify-content: center;
  align-items: center;
}

.step-icon {
  color: var(--text-primary);
  width: 16px;
  height: 16px;
}

.step-title {
  color: var(--text-primary);
  font-weight: 600;
}

.step-desc {
  color: var(--text-muted);
  margin-top: 10px;
  line-height: 1.5;
  max-width: 200px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
