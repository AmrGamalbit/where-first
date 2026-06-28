<script setup lang="ts">
import Navbar from './components/Navbar.vue'
</script>

<template>
  <Navbar />
</template>

<style>
body {
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a2e, #2d1b4e, #3d2352, #1a1a2e);
  background-size: 400% 400%;
  animation: gradientShift 8s ease infinite;
}
</style>
