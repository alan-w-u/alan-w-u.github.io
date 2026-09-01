import { useRef, useState } from 'react'
import { projects } from '../../data/projects'
import Section from '../../components/Section/Section'
import ProjectCard from '../../components/ProjectCard/ProjectCard'
import styles from './Projects.module.css'

export default function Projects() {
  const [isExpanded, setIsExpanded] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  function handleToggle() {
    if (isExpanded) {
      setIsExpanded(false)

      requestAnimationFrame(() => {
        toggleRef.current?.scrollIntoView({ block: 'end' })
      })
    } else {
      setIsExpanded(true)
    }
  }

  return (
    <Section id="projects" title="Projects" className={styles.projects}>
      <div className={`${styles.portfolio} ${isExpanded ? styles.expanded : ''}`}>
        {projects.map(project => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
      <button
        ref={toggleRef}
        className={styles.toggle}
        onClick={handleToggle}
      >
        {isExpanded ? 'Show Less' : 'Show More'}
        <div className={`${styles.chevron} ${isExpanded ? styles.expanded : ''}`} />
      </button>
    </Section>
  )
}
