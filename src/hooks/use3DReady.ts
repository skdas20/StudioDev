'use client'

import { useState, useEffect } from 'react'

interface Use3DReadyReturn {
  isReady: boolean
  hasWebGL: boolean
  isMobile: boolean
  performanceLevel: 'high' | 'medium' | 'low'
}

export function use3DReady(): Use3DReadyReturn {
  const [isReady, setIsReady] = useState(false)
  const [hasWebGL, setHasWebGL] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [performanceLevel, setPerformanceLevel] = useState<'high' | 'medium' | 'low'>('high')

  useEffect(() => {
    // Check if we're on mobile
    const checkMobile = () => {
      return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      ) || window.innerWidth < 768
    }

    setIsMobile(checkMobile())

    // Detect WebGL support
    const canvas = document.createElement('canvas')
    const gl = (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null

    if (!gl) {
      setHasWebGL(false)
      setIsReady(true)
      return
    }

    try {
      // Check device capabilities
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')

      if (debugInfo) {
        const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)

        // Detect low-end devices
        const lowEndGPUs = [
          'Intel HD Graphics 3000',
          'Intel HD Graphics 2000',
          'Mali-400',
          'Adreno 3',
        ]

        const isLowEnd = lowEndGPUs.some(gpu =>
          renderer.toLowerCase().includes(gpu.toLowerCase())
        )

        if (isLowEnd) {
          setPerformanceLevel('low')
        } else if (checkMobile()) {
          setPerformanceLevel('medium')
        } else {
          setPerformanceLevel('high')
        }
      } else if (checkMobile()) {
        setPerformanceLevel('medium')
      }

      // Check max texture size as additional performance indicator
      const maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE)
      if (maxTextureSize < 4096) {
        setPerformanceLevel('low')
      }

      setIsReady(true)
    } catch (error) {
      console.error('WebGL detection error:', error)
      setHasWebGL(false)
      setIsReady(true)
    }
  }, [])

  return { isReady, hasWebGL, isMobile, performanceLevel }
}

export function get3DConfig(performanceLevel: 'high' | 'medium' | 'low') {
  const configs = {
    high: {
      particleCount: 2000,
      targetFPS: 60,
      enablePostProcessing: true,
      shadowsEnabled: false,
      geometryDetail: 4,
    },
    medium: {
      particleCount: 1000,
      targetFPS: 30,
      enablePostProcessing: false,
      shadowsEnabled: false,
      geometryDetail: 3,
    },
    low: {
      particleCount: 300,
      targetFPS: 30,
      enablePostProcessing: false,
      shadowsEnabled: false,
      geometryDetail: 2,
    },
  }

  return configs[performanceLevel]
}
