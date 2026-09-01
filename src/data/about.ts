import type { Education, Gallery } from '../types'

export const education: Education = {
  school: 'University of British Columbia',
  major: 'BSc Computer Science',
  period: {
    start: new Date(2022, 0),
    end: new Date(2028, 0),
  },
}

export const location: string = 'Vancouver, BC'

export const gallery: Gallery = {
  'hackathons': [
    { src: '/gallery/nwhacks-2026.jpg', thumbnail: '/gallery/thumbnails/nwhacks-2026.jpg', caption: 'nwHacks 2026 — Vancouver, Canada' },
    { src: '/gallery/hack-the-north-2025.jpg', thumbnail: '/gallery/thumbnails/hack-the-north-2025.jpg', caption: 'Hack the North 2025 — Waterloo, Canada' },
    { src: '/gallery/cal-hacks-2024.jpg', thumbnail: '/gallery/thumbnails/cal-hacks-2024.jpg', caption: 'Cal Hacks 2024 — San Francisco, USA' },
    { src: '/gallery/hack-the-north-2024.jpg', thumbnail: '/gallery/thumbnails/hack-the-north-2024.jpg', caption: 'Hack the North 2024 — Waterloo, Canada' },
    { src: '/gallery/hello-hacks-2023.jpg', thumbnail: '/gallery/thumbnails/hello-hacks-2023.jpg', caption: 'Hello Hacks 2023 — Vancouver, Canada' },
  ],
  'travelling': [
    { src: '/gallery/fushimi-inari-taisha.jpg', thumbnail: '/gallery/thumbnails/fushimi-inari-taisha.jpg', caption: 'Fushimi Inari Taisha — Kyoto, Japan' },
    { src: '/gallery/dotonbori.jpg', thumbnail: '/gallery/thumbnails/dotonbori.jpg', caption: 'Dotonbori — Osaka, Japan' },
    { src: '/gallery/gyeongbokgung-palace.jpg', thumbnail: '/gallery/thumbnails/gyeongbokgung-palace.jpg', caption: 'Gyeongbokgung Palace — Seoul, South Korea' },
    { src: '/gallery/chichen-itza.jpg', thumbnail: '/gallery/thumbnails/chichen-itza.jpg', caption: 'Chichén Itzá — Mexico' },
    { src: '/gallery/banff.jpg', thumbnail: '/gallery/thumbnails/banff.jpg', caption: 'Banff National Park — Canada' },
  ],
  'hiking': [
    { src: '/gallery/norvan-falls.jpg', thumbnail: '/gallery/thumbnails/norvan-falls.jpg', caption: 'Norvan Falls — North Vancouver, Canada' },
    { src: '/gallery/st-marks-summit.jpg', thumbnail: '/gallery/thumbnails/st-marks-summit.jpg', caption: 'St. Mark\'s Summit — West Vancouver, Canada' },
    { src: '/gallery/tunnel-bluffs.jpg', thumbnail: '/gallery/thumbnails/tunnel-bluffs.jpg', caption: 'Tunnel Bluffs — Lions Bay, Canada' },
    { src: '/gallery/pkols.jpg', thumbnail: '/gallery/thumbnails/pkols.jpg', caption: 'PKOLS — Victoria, Canada' },
  ],
  'tea + matcha': [
    { src: '/gallery/matcha-stone-mill.jpg', thumbnail: '/gallery/thumbnails/matcha-stone-mill.jpg', caption: 'TOBI-EN — Uji, Japan' },
    { src: '/gallery/molly-tea.jpg', thumbnail: '/gallery/thumbnails/molly-tea.jpg', caption: 'Molly Tea — Richmond, Canada' },
    { src: '/gallery/chasanraku.jpg', thumbnail: '/gallery/thumbnails/chasanraku.jpg', caption: 'Chasanraku Tea Stand — Kyoto, Japan' },
    { src: '/gallery/yamasan.jpg', thumbnail: '/gallery/thumbnails/yamasan.jpg', caption: 'Yamasan — Uji, Japan' },
    { src: '/gallery/tsujiri.jpg', thumbnail: '/gallery/thumbnails/tsujiri.jpg', caption: 'Tsujiri — Kyoto, Japan' },
    { src: '/gallery/cowdog.jpg', thumbnail: '/gallery/thumbnails/cowdog.jpg', caption: 'Cowdog — Vancouver, Canada' },
    { src: '/gallery/maiko.jpg', thumbnail: '/gallery/thumbnails/maiko.jpg', caption: 'Matcha Café Maiko — Richmond, Canada' },
  ],
}
