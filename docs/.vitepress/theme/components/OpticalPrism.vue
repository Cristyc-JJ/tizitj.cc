<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useMotionPreference } from '../composables/useMotionPreference';

const { prefersReduced, isCompactDevice } = useMotionPreference();
const tiltX = ref(0);
const tiltY = ref(0);
const scrollOffset = ref(0);

function onPointerMove(e: MouseEvent) {
  if (prefersReduced.value || isCompactDevice.value) return;
  const target = e.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width - 0.5;
  const ny = (e.clientY - rect.top) / rect.height - 0.5;
  tiltX.value = Number((ny * -11).toFixed(2));
  tiltY.value = Number((nx * 13).toFixed(2));
}

function onPointerLeave() {
  tiltX.value = 0;
  tiltY.value = 0;
}

function onScroll() {
  if (prefersReduced.value || isCompactDevice.value) return;
  scrollOffset.value = Math.min(22, window.scrollY * 0.055);
}

const stageStyle = computed(() => {
  if (prefersReduced.value || isCompactDevice.value) return {};
  return {
    transform: `perspective(960px) rotateX(${tiltX.value}deg) rotateY(${tiltY.value}deg) translate3d(0, ${-scrollOffset.value.toFixed(1)}px, 0)`
  };
});

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
});
</script>

<template>
  <div
    class="optical-prism-wrap"
    @mousemove="onPointerMove"
    @mouseleave="onPointerLeave"
  >
    <!-- 10. AmbientLight 柔和色散环境光 -->
    <span class="prism-ambient-orb orb-violet" aria-hidden="true" />
    <span class="prism-ambient-orb orb-cyan" aria-hidden="true" />

    <!-- 1. OpticalPrism + 4. SoftParallax（内含真实静态 SVG 图像，JS 未加载时同样完整呈现立体光学玻璃环） -->
    <div class="optical-prism-stage" :style="stageStyle">
      <img
        src="/assets/brand/hero-prism-fallback.svg"
        alt="权威梯子推荐 3D 光学玻璃折射环绕主视觉"
        width="500"
        height="428"
        class="optical-prism-img"
        fetchpriority="high"
      />

      <!-- 动态折射悬浮信息晶片 -->
      <div class="prism-chip chip-top">
        <span class="chip-dot is-blue" />
        <span>12 家品牌公开台账 · 2026-12-20 核验</span>
      </div>
      <div class="prism-chip chip-bottom">
        <span class="chip-dot is-cyan" />
        <span>商业推广与 S/A/B 客观评级严格分离</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.optical-prism-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 320px;
  padding: 10px;
}

.orb-violet {
  width: 240px;
  height: 240px;
  top: 8%;
  right: 8%;
  background: rgba(215, 200, 255, 0.56);
}

.orb-cyan {
  width: 220px;
  height: 220px;
  bottom: 6%;
  left: 10%;
  background: rgba(195, 237, 230, 0.62);
}

.optical-prism-stage {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 470px;
  transition: transform 0.28s var(--prism-ease-out);
  will-change: transform;
}

.optical-prism-img {
  width: 100%;
  height: auto;
  display: block;
  filter: drop-shadow(0 24px 36px rgba(68, 104, 242, 0.14));
}

.prism-chip {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
  border-radius: var(--prism-radius-pill);
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(14px);
  box-shadow: var(--prism-shadow-crystal);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--prism-ink-primary);
  white-space: nowrap;
}

.chip-top {
  top: 6%;
  right: 0;
}

.chip-bottom {
  bottom: 6%;
  left: 0;
}

.chip-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.chip-dot.is-blue {
  background: var(--prism-accent-spectrum);
}

.chip-dot.is-cyan {
  background: #239B88;
}

@media (max-width: 640px) {
  .optical-prism-wrap {
    min-height: 230px;
  }
  .prism-chip {
    position: static;
    margin-top: 8px;
    font-size: 11.5px;
    white-space: normal;
  }
  .optical-prism-stage {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
}
</style>
