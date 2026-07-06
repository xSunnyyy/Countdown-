import { useEffect, useState, type CSSProperties } from 'react'
import type { BackgroundConfig } from '../types/countdown'
import { getPhotoUrl } from '../lib/photoStore'
import { wallpaperUrl } from '../lib/wallpapers'

export interface BackgroundLayers {
  /** Style for the element that paints the color/gradient/image itself. */
  layerStyle: CSSProperties
  /** Style for a translucent black/white scrim on top, used for brightness + blur. */
  overlayStyle: CSSProperties
}

/** Resolves a countdown's BackgroundConfig into ready-to-use inline styles, including async photo lookups. */
export function useBackgroundLayers(background: BackgroundConfig): BackgroundLayers {
  const [photoUrl, setPhotoUrl] = useState<string | undefined>(undefined)

  useEffect(() => {
    let cancelled = false
    if (background.type === 'photo') {
      getPhotoUrl(background.value).then((url) => {
        if (!cancelled) setPhotoUrl(url)
      })
    } else {
      setPhotoUrl(undefined)
    }
    return () => {
      cancelled = true
    }
  }, [background.type, background.value])

  const layerStyle: CSSProperties = {}

  if (background.type === 'solid') {
    layerStyle.backgroundColor = background.value
  } else if (background.type === 'gradient') {
    layerStyle.backgroundImage = background.value
  } else if (background.type === 'wallpaper') {
    layerStyle.backgroundImage = `url(${wallpaperUrl(background.value)})`
    layerStyle.backgroundSize = 'cover'
    layerStyle.backgroundPosition = 'center'
  } else if (background.type === 'photo') {
    if (photoUrl) {
      layerStyle.backgroundImage = `url(${photoUrl})`
      layerStyle.backgroundSize = 'cover'
      layerStyle.backgroundPosition = 'center'
    } else {
      layerStyle.backgroundColor = '#1e1b3a'
    }
  }

  const brightness = background.brightness ?? 0
  const overlayColor = brightness < 0 ? '0,0,0' : '255,255,255'
  const overlayOpacity = Math.min(Math.abs(brightness) / 100, 1) * 0.7

  const overlayStyle: CSSProperties = {
    backgroundColor: `rgba(${overlayColor}, ${overlayOpacity})`,
    backdropFilter: background.blur ? `blur(${background.blur}px)` : undefined,
    WebkitBackdropFilter: background.blur ? `blur(${background.blur}px)` : undefined,
  }

  return { layerStyle, overlayStyle }
}
