export type PerfTier = 'low' | 'high';

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

interface NavigatorWithPerf extends Navigator {
  deviceMemory?: number;
  connection?: NetworkInformationLike;
  mozConnection?: NetworkInformationLike;
  webkitConnection?: NetworkInformationLike;
}

let cachedTier: PerfTier | null = null;

/**
 * Detects device performance tier once on load.
 * LOW if CPU cores <= 4, RAM <= 4 GB, Save-Data enabled, 2g/3g connection,
 * or narrow high-DPR screen on a modest-core device.
 */
export function detectPerfTier(): PerfTier {
  if (cachedTier) return cachedTier;
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return 'high';
  }

  const nav = navigator as NavigatorWithPerf;
  const cores = nav.hardwareConcurrency;
  const memory = nav.deviceMemory;
  const conn = nav.connection ?? nav.mozConnection ?? nav.webkitConnection;
  const effectiveType = conn?.effectiveType ?? '';

  const isLowCores = typeof cores === 'number' && cores <= 4;
  const isLowMem = typeof memory === 'number' && memory <= 4;
  const isSaveData = conn?.saveData === true;
  const isSlowNet =
    effectiveType === '2g' || effectiveType === '3g' || effectiveType === 'slow-2g';
  const isNarrowHighDprLowCore =
    window.innerWidth <= 640 &&
    window.devicePixelRatio >= 2.5 &&
    typeof cores === 'number' &&
    cores <= 6;

  cachedTier =
    isLowCores || isLowMem || isSaveData || isSlowNet || isNarrowHighDprLowCore
      ? 'low'
      : 'high';

  return cachedTier;
}

/**
 * Applies `perf-low` or `perf-high` to <html> and returns the detected tier.
 */
export function applyPerfTier(): PerfTier {
  const tier = detectPerfTier();
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.classList.remove('perf-low', 'perf-high');
    root.classList.add(tier === 'low' ? 'perf-low' : 'perf-high');
  }
  return tier;
}
