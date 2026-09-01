import type { Project } from '../../types'
import { useLightbox } from '../../hooks/useLightbox'
import Card from '../Card/Card'
import Thumbnail from '../Thumbnail/Thumbnail'
import Lightbox from '../Lightbox/Lightbox'
import Skills from '../Skills/Skills'
import styles from './ProjectCard.module.css'

interface ProjectCardProps {
  project: Project
  className?: string
}

export default function ProjectCard({ project, className }: ProjectCardProps) {
  const lightbox = useLightbox()

  return (
    <Card className={`${styles.projectCard} ${className ?? ''}`}>
      <Thumbnail
        image={project.thumbnail}
        alt={project.name}
        onClick={() => lightbox.open(0)}
        className={styles.thumbnail}
      />
      <a href={project.link} target="_blank" rel="noopener noreferrer" className={styles.header}>
        <h4>{project.name}</h4>
        <div className={styles.arrow} />
      </a>
      {project.skills.length > 0 && (
        <Skills skills={project.skills} />
      )}
      {lightbox.imageIndex !== null && (
        <Lightbox
          images={[project.thumbnail]}
          imageIndex={lightbox.imageIndex}
          onClose={lightbox.close}
        />
      )}
    </Card>
  )
}
