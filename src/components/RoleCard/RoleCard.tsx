import type { Role } from '../../types'
import { useLightbox } from '../../hooks/useLightbox'
import Card from '../Card/Card'
import Thumbnail from '../Thumbnail/Thumbnail'
import Lightbox from '../Lightbox/Lightbox'
import Skills from '../Skills/Skills'
import styles from './RoleCard.module.css'

interface RoleCardProps {
  role: Role
  className?: string
}

export default function RoleCard({ role, className }: RoleCardProps) {
  const lightbox = useLightbox()

  const dateTimeFormatter = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' })
  const start = dateTimeFormatter.format(role.period.start)
  const end = role.period.end && role.period.end <= new Date()
    ? dateTimeFormatter.format(role.period.end)
    : 'Present'

  return (
    <Card className={`${styles.roleCard} ${className ?? ''}`}>
      <div className={styles.header}>
        <img src={role.logo} alt={role.organization} draggable="false" />
        <div>
          <h4>{role.title}</h4>
          <h5>{role.organization}</h5>
          <p>
            <span>{start}</span>
            {' - '}
            <span>{end}</span>
          </p>
        </div>
      </div>
      {role.skills.length > 0 && (
        <Skills skills={role.skills} />
      )}
      {role.details.length > 0 && (
        <ul className={styles.details}>
          {role.details.map(detail => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      )}
      {role.images.length > 0 && (
        <ul className={styles.gallery}>
          {role.images.map((image, index) => (
            <li key={image.src}>
              <Thumbnail
                image={image}
                onClick={() => lightbox.open(index)}
                className={styles.thumbnail}
              />
            </li>
          ))}
        </ul>
      )}
      {lightbox.imageIndex !== null && (
        <Lightbox
          images={role.images}
          imageIndex={lightbox.imageIndex}
          onClose={lightbox.close}
        />
      )}
    </Card>
  )
}
