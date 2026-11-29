'use client'

import Link from 'next/link'
import { relativeTime, coverImageUrl, fallbackCoverImage } from '@/lib/site'
import styles from './Stories.module.css'

/**
 * Wire story rendered as a grid card (same visual language as StoryCard) so
 * RSS items can sit alongside Newswire's own articles inside section grids.
 * Reads happen ON Newswire at /wire/[id]; the publisher is credited there.
 */
export default function WireCard({ item, variant = 'card' }) {
  const href = `/wire/${item.id}`
  const showImage = variant === 'lead' || variant === 'card'
  const src = coverImageUrl(item.image_url)
  const fb = fallbackCoverImage()

  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      {showImage && src && (
        <Link href={href} className={styles.cardMedia} tabIndex={-1} aria-hidden="true">
          <img src={src} alt={item.title} loading="lazy" referrerPolicy="no-referrer" onError={(e) => { if (fb && e.target.src !== fb) e.target.src = fb }} />
        </Link>
      )}
      <h3 className={styles.cardTitle}>
        <Link href={href}>{item.title}</Link>
      </h3>
      {item.excerpt && variant !== 'compact' && variant !== 'small' && (
        <p className={styles.cardExcerpt}>{item.excerpt}</p>
      )}
      <div className={`meta ${styles.metaRow}`}>
        <span className="time">{relativeTime(item.published_at)}</span>
        <span className="sep">|</span>
        <span>{item.source}</span>
      </div>
    </article>
  )
}