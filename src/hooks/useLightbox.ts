import { useState } from 'react'

export function useLightbox() {
  const [imageIndex, setImageIndex] = useState<number | null>(null)

  function open(index: number) {
    setImageIndex(index)
  }

  function close() {
    setImageIndex(null)
  }

  return {
    imageIndex,
    open,
    close,
  }
}
