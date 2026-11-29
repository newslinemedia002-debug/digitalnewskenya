'use client'

import { fallbackCoverImage } from '@/lib/site'

/**
 * Renders an  whose src is resolved server-side via coverImageUrl().
 * If the image fails to load at runtime (locked Supabase bucket), swaps to
 * the fallback image. Safe to use inside Server Components.
 */
export default function CoverImage({ src, alt, className, loading = 'lazy', width, height }) {
  const fb = fallbackCoverImage()
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={(e) => {
        if (fb && e.target.src !== fb) e.target.src = fb
      }}
      {...(width ? { width } : {})}
      {...(height ? { height } : {})}
    />
  )
}