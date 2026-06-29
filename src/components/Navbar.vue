<script setup lang="ts"></script>
<template>
  <nav class="navbar">
    <RouterLink to="/" class="navbar-logo">WhereFirst</RouterLink>
    <ul class="navbar-links">
      <RouterLink to="/explore" class="navbar-link">Explore</RouterLink>
      <RouterLink to="/compare" class="navbar-link">Compare</RouterLink>
      <RouterLink to="/planner" class="navbar-link">Trip Planner</RouterLink>
      <RouterLink to="currency" class="navbar-link">Currency</RouterLink>
    </ul>
  </nav>
</template>
<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  width: fit-content;
  min-width: 600px;
  background-color: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 50px;
  backdrop-filter: blur(var(--glass-blur));
  margin: 20px auto;
  padding: 0 20px;
}

.navbar-logo {
  background: linear-gradient(135deg, #ffffff, #ffd700);
  display: flex;
  align-items: center;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  cursor: pointer;
  transition: all 0.3s ease;
}

.navbar-logo:hover {
  filter: drop-shadow(0 0 12px var(--accent-glow));
  transform: scale(1.05);
  letter-spacing: 3px;
}

.navbar-links {
  display: flex;
  justify-content: space-around;
  align-items: center;
  list-style-type: none;
  gap: 10px;
}

.navbar-link {
  padding: 8px 16px;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  border-radius: 20px;
  transition: all 0.3s ease;
  border: 1px solid transparent;
  text-decoration: none;
}

.navbar-link:hover {
  color: white;
  background: var(--glass-hover);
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
    color: var(--accent-primary);
  }
}
</style>
