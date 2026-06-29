<script setup lang="ts">
import Navbar from './components/Navbar.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="orb orb-1"></div>
  <div class="orb orb-2"></div>
  <div class="orb orb-3"></div>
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

.orb {
  position: fixed;
  pointer-events: none;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.8;
}

.orb-1 {
  width: 500px;
  height: 500px;
  top: -100px;
  left: -100px;
  animation:
    auroraMove1 12s ease-in-out infinite,
    auroraColor1 8s ease-in-out infinite;
}

.orb-2 {
  width: 400px;
  height: 400px;
  bottom: -100px;
  right: -100px;
  animation:
    auroraMove2 12s ease-in-out infinite,
    auroraColor2 10s ease-in-out infinite;
}

.orb-3 {
  width: 300px;
  height: 300px;
  bottom: 40%;
  right: 40%;
  animation:
    auroraMove3 12s ease-in-out infinite,
    auroraColor3 12s ease-in-out infinite;
}

@keyframes auroraMove1 {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(100px, 80px) scale(1.1);
  }
  66% {
    transform: translate(-50px, 120px) scale(0.9);
  }
}

@keyframes auroraMove2 {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(-120px, -80px) scale(1.2);
  }
  66% {
    transform: translate(60px, -100px) scale(0.95);
  }
}

@keyframes auroraMove3 {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(-80px, 60px) scale(1.15);
  }
}

@keyframes auroraColor1 {
  0%,
  100% {
    background: rgba(0, 255, 180, 0.15);
  }
  50% {
    background: rgba(0, 180, 255, 0.12);
  }
}

@keyframes auroraColor2 {
  0%,
  100% {
    background: rgba(180, 80, 255, 0.12);
  }
  50% {
    background: rgba(255, 80, 180, 0.1);
  }
}

@keyframes auroraColor3 {
  0%,
  100% {
    background: rgba(80, 120, 255, 0.1);
  }
  50% {
    background: rgba(0, 255, 200, 0.08);
  }
}
</style>
