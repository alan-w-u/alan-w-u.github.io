import { useState } from 'react'
import { education, location, gallery } from '../../data/about'
import { useLightbox } from '../../hooks/useLightbox'
import Section from '../../components/Section/Section'
import Card from '../../components/Card/Card'
import Thumbnail from '../../components/Thumbnail/Thumbnail'
import Lightbox from '../../components/Lightbox/Lightbox'
import styles from './About.module.css'

export default function About() {
  const [category, setCategory] = useState(Object.keys(gallery)[0])

  const lightbox = useLightbox()

  const dateTimeFormatter = new Intl.DateTimeFormat('en-US', { year: 'numeric' })
  const start = dateTimeFormatter.format(education.period.start)
  const end = dateTimeFormatter.format(education.period.end)

  return (
    <Section id="about" title="About" className={styles.about}>
      <div className={styles.cards}>
        <Card className={`${styles.card} ${styles.education}`}>
          <img src="/logos/ubc.png" alt="UBC" draggable="false" />
          <div>
            <h4>{education.school}</h4>
            <h5>{education.major}</h5>
            <p>{start} - {end}</p>
          </div>
        </Card>
        <Card className={`${styles.card} ${styles.location}`}>
          <h4>📍 {location}</h4>
        </Card>
        <Card className={`${styles.card} ${styles.gallery}`}>
          <h4>📷 Gallery</h4>
          <ul className={styles.categories}>
            {Object.keys(gallery).map(_category => (
              <li key={_category}>
                <button
                  className={_category === category ? styles.selected : ''}
                  aria-pressed={_category === category}
                  onClick={() => setCategory(_category)}
                >
                  {_category}
                </button>
              </li>
            ))}
          </ul>
          <ul className={styles.images}>
            {gallery[category].map((image, index) => (
              <li key={image.src}>
                <Thumbnail
                  image={image}
                  onClick={() => lightbox.open(index)}
                  className={styles.thumbnail}
                />
              </li>
            ))}
          </ul>
          {lightbox.imageIndex !== null && (
            <Lightbox
              images={gallery[category]}
              imageIndex={lightbox.imageIndex}
              onClose={lightbox.close}
            />
          )}
        </Card>
      </div>
    </Section>
  )
}
