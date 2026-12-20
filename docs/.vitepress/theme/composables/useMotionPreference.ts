import { onMounted, onUnmounted, ref } from 'vue';

export function useMotionPreference() {
  const prefersReduced = ref(false);
  const isCompactDevice = ref(false);

  let mqlMotion: MediaQueryList | null = null;
  let mqlViewport: MediaQueryList | null = null;

  const sync = () => {
    const lowCores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2;
    prefersReduced.value = Boolean(mqlMotion?.matches) || lowCores;
    isCompactDevice.value = Boolean(mqlViewport?.matches);
  };

  onMounted(() => {
    if (typeof window === 'undefined') return;
    mqlMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    mqlViewport = window.matchMedia('(max-width: 768px)');
    sync();
    mqlMotion.addEventListener?.('change', sync);
    mqlViewport.addEventListener?.('change', sync);
  });

  onUnmounted(() => {
    mqlMotion?.removeEventListener?.('change', sync);
    mqlViewport?.removeEventListener?.('change', sync);
  });

  return {
    prefersReduced,
    isCompactDevice
  };
}
