import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Image } from '../../types'
import styles from './Lightbox.module.css'

interface LightboxProps {
  images: Image[]
  imageIndex?: number
  onClose: () => void
}

export default function Lightbox({ images, imageIndex = 0, onClose }: LightboxProps) {
  const [index, setIndex] = useState(imageIndex)
  const lightboxRef = useRef<HTMLDivElement>(null)

  const image = images[index]
  const hasMultiple = images.length > 1

  function previous() {
    setIndex(current => (current - 1 + images.length) % images.length)
  }

  function next() {
    setIndex(current => (current + 1) % images.length)
  }

  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null
    lightboxRef.current?.focus()

    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = overflow
      trigger?.focus()
    }
  }, [])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft') {
        previous()
      } else if (event.key === 'ArrowRight') {
        next()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [images.length, onClose])

  return createPortal(
    <div
      ref={lightboxRef}
      className={styles.lightbox}
      role="dialog"
      aria-label="Lightbox"
      aria-modal="true"
      tabIndex={-1}
      onClick={onClose}
    >
      <button
        className={`${styles.control} ${styles.close}`}
        aria-label="Close"
        onClick={event => {
          event.stopPropagation()
          onClose()
        }}
      >
        <div className={styles.icon} />
      </button>
      <figure>
        <img
          src={image.src}
          alt={image.caption}
          draggable="false"
          onClick={event => event.stopPropagation()}
        />
        {image.caption && (
          <figcaption>{image.caption}</figcaption>
        )}
      </figure>
      {hasMultiple && (
        <>
          <button
            className={`${styles.control} ${styles.previous}`}
            aria-label="Previous"
            onClick={event => {
              event.stopPropagation()
              previous()
            }}
          >
            <div className={styles.icon} />
          </button>
          <button
            className={`${styles.control} ${styles.next}`}
            aria-label="Next"
            onClick={event => {
              event.stopPropagation()
              next()
            }}
          >
            <div className={styles.icon} />
          </button>
          <p
            className={styles.counter}
            aria-live="polite"
            aria-atomic="true"
          >
            {index + 1} / {images.length}
          </p>
        </>
      )}
    </div>,
    document.body
  )
}
