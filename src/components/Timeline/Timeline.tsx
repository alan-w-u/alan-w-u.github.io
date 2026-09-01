import type { ReactNode } from 'react'
import styles from './Timeline.module.css'

interface TimelineProps<T> {
  items: T[]
  renderItem: (item: T) => ReactNode
}

export default function Timeline<T>({ items, renderItem }: TimelineProps<T>) {
  return (
    <ul className={styles.timeline}>
      {items.map((item, index) => (
        <li key={index} className={styles.item}>
          <div className={styles.axis}>
            <div className={styles.marker} />
          </div>
          {renderItem(item)}
        </li>
      ))}
    </ul>
  )
}
