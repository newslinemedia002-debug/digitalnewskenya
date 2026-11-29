'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { categoryLabel, relativeTime, coverImageUrl, fallbackCoverImage } from '@/lib/site'
import styles from './Stories.module.css'

function Meta({ article }) {
  return (
    <div className={`meta ${styles.metaRow}`}>
      <span className="time">{relativeTime(article.published_at || article.created_at)}</span>
      <span className="sep">|</span>
      <Link href={`/section/${article.category}`}>{categoryLabel(article.category)}</Link>
    </div>
  )
}

export default function StoryCard({ article, variant = 'card' }) {
  const href = `/news/${article.slug}`
  const showImage = variant === 'lead' || variant === 'card'
  const src = coverImageUrl(article.cover_image_url)
  const fb = fallbackCoverImage()
  const imgRef = useRef(null)

  useEffect(() => {
    if (!imgRef.current || !fb) return
    const timer = setTimeout(() => {
      if (imgRef.current && !imgRef.current.complete && imgRef.current.src !== fb) {
        imgRef.current.src = fb
      }
    }, 3000)
    return () => clearTimeout(timer)
  }, [src, fb])

  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      {showImage && src && (
        <Link href={href} className={styles.cardMedia} tabIndex={-1} aria-hidden="true">
          <img ref={imgRef} src={src} alt={article.title} loading={variant === 'lead' ? 'eager' : 'lazy'} referrerPolicy="no-referrer" onError={(e) => { if (fb && e.target.src !== fb) e.target.src = fb }} />
        </Link>
      )}
      {article.is_breaking && variant === 'lead' && (
        <span className="breakingChip" style={{ marginBottom: 8 }}>Breaking</span>
      )}
      <h3 className={styles.cardTitle}>
        <Link href={href}>{article.title}</Link>
      </h3>
      {article.excerpt && variant !== 'compact' && variant !== 'small' && (
        <p className={styles.cardExcerpt}>{article.excerpt}</p>
      )}
      <Meta article={article} />
    </article>
  )
}