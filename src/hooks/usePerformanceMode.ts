import { useState, useEffect } from 'react';

export function usePerformanceMode() {
  const [performanceMode, setPerformanceMode] = useState<'low' | 'normal' | 'auto'>('auto');

  useEffect(() => {
    const saved = localStorage.getItem('byteo_performance_mode');
    if (saved === 'low' || saved === 'normal') {
      setPerformanceMode(saved);
      return;
    }

    // Auto-detect low-end
    const cores = (navigator as any).hardwareConcurrency || 4;
    const memory = (navigator as any).deviceMemory || 4;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (cores <= 2 || memory <= 2 || prefersReduced) {
      setPerformanceMode('low');
    } else {
      setPerformanceMode('normal');
    }
  }, []);

  const togglePerformance = () => {
    const next = performanceMode === 'low' ? 'normal' : 'low';
    setPerformanceMode(next);
    localStorage.setItem('byteo_performance_mode', next);
  };

  const isLowPerformance = performanceMode === 'low';

  return { isLowPerformance, togglePerformance, performanceMode };
}