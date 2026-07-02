<script setup lang="ts"></script>
<template>
  <div class="skeleton-card">
    <div class="skeleton-header">
      <div class="skeleton-flag"></div>
      <div class="skeleton-title-group">
        <div class="skeleton-line wide"></div>
        <div class="skeleton-line narrow"></div>
      </div>
    </div>
    <div class="skeleton-section">
      <div class="skeleton-line medium"></div>
      <div class="skeleton-temp"></div>
      <div class="skeleton-line narrow"></div>
    </div>
    <div class="skeleton-details">
      <div class="skeleton-circle"></div>
      <div class="skeleton-circle"></div>
      <div class="skeleton-circle"></div>
    </div>
  </div>
</template>

<style scoped>
.skeleton-card {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  backdrop-filter: var(--glass-blur);
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.skeleton-header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.skeleton-flag {
  width: 60px;
  height: 40px;
  flex-shrink: 0;
}

.skeleton-title-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.skeleton-line {
  height: 14px;
}

.skeleton-line.wide {
  width: 70%;
}
.skeleton-line.medium {
  width: 50%;
}
.skeleton-line.narrow {
  width: 35%;
}

.skeleton-temp {
  width: 80px;
  height: 48px;
  margin: 8px auto;
}

.skeleton-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.skeleton-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin: 0 auto;
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.skeleton-card * {
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.05) 25%,
    rgba(255, 255, 255, 0.12) 50%,
    rgba(255, 255, 255, 0.05) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 8px;
}
</style>
