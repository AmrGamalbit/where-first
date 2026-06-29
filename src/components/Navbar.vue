<script setup lang="ts"></script>
<template>
  <nav class="navbar">
    <ul class="navbar-links">
      <li>WhereFirst</li>
      <li>Explore</li>
      <li>Compare</li>
      <li>Currency</li>
    </ul>
  </nav>
</template>
<style scoped>
.navbar {
  display: flex;
  justify-content: center;
  width: fit-content;
  min-width: 600px;
  background-color: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50px;
  backdrop-filter: blur(10px);
  margin: 20px auto;
}

.navbar-links {
  display: flex;
  justify-content: space-around;
  align-items: center;
  color: white;
  list-style-type: none;
  gap: 10px;
}

.navbar-links li {
  padding: 8px 16px;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  border-radius: 20px;
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

.navbar-links li:hover {
  color: white;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  animation: float-glow 1.25s ease-in-out infinite;
}

@keyframes float-glow {
  0%,
  100% {
    transform: translateY(0);
    box-shadow: 0 0 8px rgba(255, 255, 255, 0.15);
    color: rgba(255, 255, 255, 0.7);
  }
  50% {
    transform: translateY(-3px);
    box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
    color: #5ac3bf;
  }
}
</style>
