import { useRef } from 'react'
import { useStarField } from '../hooks/useStarField'

export function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useStarField(canvasRef)
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        background: 'var(--void)',
      }}
    />
  )
}
