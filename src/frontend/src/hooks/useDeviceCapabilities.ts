import { useMemo } from 'react';

export interface DeviceCapabilities {
  isMobile: boolean;
  isTouch: boolean;
  pixelRatio: number;
  enableShadows: boolean;
  treeCount: number;
  meshDetail: 'low' | 'medium' | 'high';
}

export function useDeviceCapabilities(): DeviceCapabilities {
  return useMemo(() => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    // Detect GPU tier based on device
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') as WebGLRenderingContext | null;
    let gpuTier: 'low' | 'medium' | 'high' = 'medium';
    
    if (gl) {
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL).toLowerCase();
        if (renderer.includes('mali') || renderer.includes('adreno 3') || renderer.includes('adreno 4')) {
          gpuTier = 'low';
        } else if (renderer.includes('adreno 6') || renderer.includes('apple')) {
          gpuTier = 'high';
        }
      }
    }

    // Mobile devices get lower settings
    if (isMobile) {
      gpuTier = gpuTier === 'high' ? 'medium' : 'low';
    }

    return {
      isMobile,
      isTouch,
      pixelRatio: Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2),
      enableShadows: gpuTier !== 'low',
      treeCount: gpuTier === 'low' ? 6 : gpuTier === 'medium' ? 8 : 12,
      meshDetail: gpuTier,
    };
  }, []);
}
