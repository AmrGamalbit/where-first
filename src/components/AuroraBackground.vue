<template>
  <div class="orb orb-1"></div>
  <div class="orb orb-2"></div>
  <div class="orb orb-3"></div>
</template>

<style scoped>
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
    orbMove1 12s ease-in-out infinite,
    orbColor1 8s ease-in-out infinite;
}

.orb-2 {
  width: 400px;
  height: 400px;
  bottom: -100px;
  right: -100px;
  animation:
    orbMove2 12s ease-in-out infinite,
    orbColor2 10s ease-in-out infinite;
}

.orb-3 {
  width: 300px;
  height: 300px;
  bottom: 40%;
  right: 40%;
  animation:
    orbMove3 12s ease-in-out infinite,
    orbColor3 12s ease-in-out infinite;
}

@keyframes orbMove1 {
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

@keyframes orbMove2 {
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

@keyframes orbMove3 {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(-80px, 60px) scale(1.15);
  }
}

@keyframes orbColor1 {
  0%,
  100% {
    background: rgba(var(--orb-1-rgb), 0.15);
  }
  50% {
    background: rgba(var(--orb-1-rgb), 0.12);
  }
}

@keyframes orbColor2 {
  0%,
  100% {
    background: rgba(var(--orb-2-rgb), 0.12);
  }
  50% {
    background: rgba(var(--orb-2-rgb), 0.1);
  }
}

@keyframes orbColor3 {
  0%,
  100% {
    background: rgba(var(--orb-3-rgb), 0.1);
  }
  50% {
    background: rgba(var(--orb-3-rgb), 0.08);
  }
}
</style>
