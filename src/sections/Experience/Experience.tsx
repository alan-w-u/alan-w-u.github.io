import { experience } from '../../data/experience'
import Section from '../../components/Section/Section'
import Timeline from '../../components/Timeline/Timeline'
import RoleCard from '../../components/RoleCard/RoleCard'
import styles from './Experience.module.css'

export default function Experience() {
  return (
    <Section id="experience" title="Experience" className={styles.experience}>
      <Timeline items={experience} renderItem={role => <RoleCard role={role} />} />
    </Section>
  )
}
