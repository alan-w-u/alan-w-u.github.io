import type { Contact } from '../../types'
import styles from './Contacts.module.css'

interface ContactsProps {
  contacts: Contact[]
}

export default function Contacts({ contacts }: ContactsProps) {
  return (
    <div className={styles.contacts}>
      {contacts.map(contact => (
        <a key={contact.label} href={contact.link} target="_blank" rel="noopener noreferrer">
          <img src={contact.icon} alt={contact.label} draggable="false" />
        </a>
      ))}
    </div>
  )
}
