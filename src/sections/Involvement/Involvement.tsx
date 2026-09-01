import { involvement } from '../../data/involvement'
import Section from '../../components/Section/Section'
import Timeline from '../../components/Timeline/Timeline'
import RoleCard from '../../components/RoleCard/RoleCard'
import styles from './Involvement.module.css'

export default function Involvement() {
  return (
    <Section id="involvement" title="Involvement" className={styles.involvement}>
      <Timeline items={involvement} renderItem={role => <RoleCard role={role} />} />
    </Section>
  )
}
