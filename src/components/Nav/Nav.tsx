import { useEffect, useRef, useState } from 'react'
import { sections } from '../../data/sections'
import styles from './Nav.module.css'

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handlePointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  function navigate(id: string) {
    document.getElementById(id)?.scrollIntoView()
    setIsOpen(false)
  }

  return (
    <nav ref={navRef} className={styles.nav}>
      <div
        className={`${styles.menu} ${isOpen ? styles.open : ''}`}
        aria-hidden={!isOpen}
      >
        {sections.map(section => (
          <button key={section} onClick={() => navigate(section)}>
            {section}
          </button>
        ))}
      </div>
      <button
        className={styles.toggle}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(state => !state)}
      >
        <div className={`${styles.bar} ${isOpen ? styles.open : ''}`} aria-hidden="true" />
        <div className={`${styles.bar} ${isOpen ? styles.open : ''}`} aria-hidden="true" />
        <div className={`${styles.bar} ${isOpen ? styles.open : ''}`} aria-hidden="true" />
      </button>
    </nav>
  )
}
