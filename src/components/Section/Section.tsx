import type { ReactNode } from 'react'
import type { SectionId } from '../../data/sections'
import styles from './Section.module.css'

interface SectionProps {
  id: SectionId
  title?: string
  className?: string
  children: ReactNode
}

export default function Section({ id, title, className, children }: SectionProps) {
  return (
    <section id={id} className={`${styles.section} ${className ?? ''}`}>
      {title && <h1 className={styles.title}>{title}</h1>}
      {children}
    </section>
  )
}
