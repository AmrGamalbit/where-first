<script setup lang="ts">
import type { WeatherData } from '@/types'
import { computed, ref } from 'vue'
import { MoonIcon, SunIcon } from '@heroicons/vue/16/solid'

const props = defineProps<{ weather: WeatherData }>()
const weather = props.weather

const tempColor = computed(() => {
  return weather.current.isDay ? '#ffb347' : '#a78bfa'
})

const WMO_CODES: Record<number, string> = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  61: 'Light rain',
  63: 'Rain',
  65: 'Heavy rain',
  71: 'Light snow',
  73: 'Snow',
  80: 'Showers',
  95: 'Thunderstorm',
}

const condition = computed(() => WMO_CODES[props.weather.current.weathercode] ?? 'Unknown')
const isClimateOpen = ref(false)
</script>
<template>
  <section>
    <h3 class="section-title">Weather</h3>
    <div class="temp-block">
      <div class="current-temp-container">
        <component :is="weather.current.isDay ? SunIcon : MoonIcon" :style="{ color: tempColor }" />
        <span class="current-temp" :style="{ color: tempColor }"
          >{{ weather.current.temp }} °C</span
        >
      </div>
      <div class="condition-row">
        <p class="weather-condition">{{ condition }}</p>
        <span class="separator">·</span>
        <p class="feels-like">Feels like {{ weather.current.feelsLike }}°C</p>
      </div>
      <div class="temp-range">
        <span class="temp-max">↑ {{ weather.today.max }}°C</span
        ><span class="temp-min">↓ {{ weather.today.min }}°C</span>
      </div>
    </div>
    <div class="weather-details">
      <div class="detail-item">
        <span>💨</span>
        <p>{{ weather.current.windspeed }} km/h</p>
      </div>
      <div class="detail-item">
        <span>💧</span>
        <p>{{ weather.current.humidity }}%</p>
      </div>
      <div class="detail-item">
        <span>☀️</span>
        <p>UV {{ weather.current.uvIndex }}</p>
      </div>
    </div>
    <div class="climate-section">
      <button @click="isClimateOpen = !isClimateOpen" class="climate-toggle">
        Monthly Climate
      </button>
      <Transition name="accordion">
        <ul class="climate-list" v-if="isClimateOpen">
          <li v-for="(temp, month) in weather.climate" :key="month" class="climate-item">
            <span class="climate-month">{{ month }}</span>
            <span class="climate-temp">{{ temp }}°C</span>
          </li>
        </ul>
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.section-title {
  color: var(--accent-primary);
  font-size: 1rem;
  font-weight: 600;
  margin: 10px 0 16px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.temp-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.current-temp-container {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
}

.current-temp-container svg {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
}

.current-temp {
  font-weight: 700;
  font-size: 3rem;
  display: flex;
}

.condition-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.separator {
  color: var(--text-faint);
  font-size: 2rem;
}

.weather-condition {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.feels-like {
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 400;
}

.temp-range {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.temp-max {
  font-size: 0.9rem;
  font-weight: 500;
  color: #ff6b6b;
}

.temp-min {
  font-size: 0.9rem;
  font-weight: 500;
  color: #60a5fa;
}

.weather-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding: 16px 0;
}

.detail-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  color: var(--text-muted);
}

.detail-item span:first-child {
  font-size: 1.2rem;
}

.climate-toggle {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px 0;
  color: var(--text-primary);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  transition: color 0.3s ease;
}

.climate-toggle:hover {
  color: var(--accent-primary);
}

.climate-list {
  list-style-type: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 10px;
}

.climate-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  border-bottom: 1px solid var(--glass-border);
}

.climate-month {
  color: var(--text-primary);
  font-weight: 500;
}

.climate-temp {
  color: var(--accent-primary);
  font-weight: 600;
}

.accordion-enter-active,
.accordion-leave-active {
  transition: all 0.3s ease;
  max-height: 500px;
}

.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>
