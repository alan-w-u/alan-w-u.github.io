import type { Image } from '../../types'
import styles from './Thumbnail.module.css'

interface ThumbnailProps {
  image: Image
  alt?: string
  onClick: () => void
  className?: string
}

export default function Thumbnail({ image, alt, onClick, className }: ThumbnailProps) {
  return (
    <button className={`${styles.thumbnail} ${className ?? ''}`} onClick={onClick}>
      <img
        src={image.thumbnail}
        alt={alt ?? image.caption}
        loading="lazy"
        decoding="async"
        draggable="false"
      />
    </button>
  )
}
