import type { CSSProperties, ReactNode } from 'react'
import type { BackgroundConfig } from '../types/countdown'
import { useBackgroundLayers } from '../hooks/useBackgroundLayers'

interface BackgroundViewProps {
  background: BackgroundConfig
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

/** Paints a countdown's background (color/gradient/wallpaper/photo) plus its readability scrim. */
export function BackgroundView({ background, className = '', style, children }: BackgroundViewProps) {
  const { layerStyle, overlayStyle } = useBackgroundLayers(background)

  return (
    <div className={`relative overflow-hidden ${className}`} style={style}>
      <div className="absolute inset-0 transition-[background-image,background-color] duration-500" style={layerStyle} />
      <div className="absolute inset-0" style={overlayStyle} />
      <div className="relative h-full w-full">{children}</div>
    </div>
  )
}
