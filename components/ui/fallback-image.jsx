'use client'

import { useState, useEffect } from 'react'

export function FallbackImage({ src, alt, fallbackSrc = '/images/placeholder.png', className = '', ...props }) {
  const [imgSrc, setImgSrc] = useState(src)

  useEffect(() => {
    setImgSrc(src)
  }, [src])

  return (
    <img
      src={imgSrc || fallbackSrc}
      alt={alt || ''}
      className={className}
      onError={() => {
        setImgSrc(fallbackSrc)
      }}
      {...props}
    />
  )
}
