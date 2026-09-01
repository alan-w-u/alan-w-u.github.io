import styles from './Skills.module.css'

interface SkillsProps {
  skills: string[]
}

export default function Skills({ skills }: SkillsProps) {
  return (
    <ul className={styles.skills}>
      {skills.map(skill => (
        <li key={skill}>{skill}</li>
      ))}
    </ul>
  )
}
