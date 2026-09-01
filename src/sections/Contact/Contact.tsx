import { contacts } from '../../data/contacts'
import Section from '../../components/Section/Section'
import Contacts from '../../components/Contacts/Contacts'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <Section id="contact" title="Contact" className={styles.contact}>
      <p className={styles.invitation}>
        Have a question or just want to say hi?
        <br />
        Feel free to reach out!
      </p>
      <Contacts contacts={contacts} />
      <p className={styles.postscript}>I'm not a designer I tried my best</p>
    </Section>
  )
}
