import { contacts } from '../../data/contacts'
import Section from '../../components/Section/Section'
import Contacts from '../../components/Contacts/Contacts'
import styles from './Home.module.css'

export default function Home() {
  return (
    <Section id="home" className={styles.home}>
      <img src="/alan-wu.jpg" alt="Alan Wu" fetchPriority="high" draggable="false" />
      <h1>Hi, I'm Alan 🍵</h1>
      <h3>Computer Science @ UBC</h3>
      <Contacts contacts={contacts} />
      <div className={styles.blobs} aria-hidden="true">
        <div className={styles.blob} />
        <div className={styles.blob} />
        <div className={styles.blob} />
        <div className={styles.blob} />
      </div>
    </Section>
  )
}
