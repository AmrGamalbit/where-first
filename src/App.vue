<script setup lang="ts">
import Navbar from './components/Navbar.vue'
import { RouterView } from 'vue-router'
import AuroraBackground from './components/AuroraBackground.vue'
</script>

<template>
  <AuroraBackground />
  <Navbar />
  <RouterView />
</template>

<style>
body {
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a2e, #2d1b4e, #3d2352, #1a1a2e);
  background-size: 400% 400%;
  animation: gradientShift 8s ease infinite;
  font-family: 'Inter', sans-serif;
}

@keyframes gradientShift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}
</style>
