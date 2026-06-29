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
