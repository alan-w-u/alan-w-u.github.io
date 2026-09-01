import type { Role } from '../types'

export const involvement: Role[] = [
  {
    organization: 'nwPlus',
    title: 'Hackathon Logistics Coordinator (nwHacks)',
    logo: '/logos/nwplus.png',
    period: {
      start: new Date(2026, 3),
    },
    skills: [],
    details: [],
    images: [
      { src: '/roles/nwplus-beach.jpg', thumbnail: '/roles/thumbnails/nwplus-beach.jpg', caption: 'Beach social' },
    ],
  },
  {
    organization: 'UBC Science Undergraduate Society',
    title: 'Web Developer',
    logo: '/logos/science-undergraduate-society.png',
    period: {
      start: new Date(2025, 5),
      end: new Date(2026, 3),
    },
    skills: [],
    details: [],
    images: [
      { src: '/roles/sus-dev-social.jpg', thumbnail: '/roles/thumbnails/sus-dev-social.jpg', caption: 'Board game social' },
      { src: '/roles/sus-dev-escape-room.jpg', thumbnail: '/roles/thumbnails/sus-dev-escape-room.jpg', caption: 'Escape room social' },
    ],
  },
  {
    organization: 'UBC Science Undergraduate Society',
    title: 'Hackathon Logistics Coordinator (Hack the Coast)',
    logo: '/logos/science-undergraduate-society.png',
    period: {
      start: new Date(2025, 6),
      end: new Date(2026, 1),
    },
    skills: [],
    details: [],
    images: [
      { src: '/roles/sus-htc-team.jpg', thumbnail: '/roles/thumbnails/sus-htc-team.jpg', caption: 'Hack the Coast organizing team' },
      { src: '/roles/sus-htc-techjoyce.jpg', thumbnail: '/roles/thumbnails/sus-htc-techjoyce.jpg', caption: 'TechJoyce with the Hack the Coast team' },
      { src: '/roles/sus-htc-techjoyce-workshop.jpg', thumbnail: '/roles/thumbnails/sus-htc-techjoyce-workshop.jpg', caption: 'TechJoyce hosting a hardware workshop' },
      { src: '/roles/sus-htc-hackers.jpg', thumbnail: '/roles/thumbnails/sus-htc-hackers.jpg', caption: 'Hackers working in the LSI atrium' },
      { src: '/roles/sus-htc-food.jpg', thumbnail: '/roles/thumbnails/sus-htc-food.jpg', caption: 'Dinner service' },
    ],
  },
  {
    organization: 'UBC iGEM',
    title: 'Software Developer',
    logo: '/logos/igem.png',
    period: {
      start: new Date(2025, 1),
      end: new Date(2025, 10),
    },
    skills: [],
    details: [],
    images: [
      { src: '/roles/igem-prizes.jpg', thumbnail: '/roles/thumbnails/igem-prizes.jpg', caption: 'Gold medal and swag from the 2025 iGEM Grand Jamboree' },
      { src: '/roles/igem-holding-prizes.jpg', thumbnail: '/roles/thumbnails/igem-holding-prizes.jpg', caption: 'Gold medal, swag, and the team\'s storybook' },
      { src: '/roles/igem-release-party.jpg', thumbnail: '/roles/thumbnails/igem-release-party.jpg', caption: 'Release party for the revamped UBC iGEM website' },
      { src: '/roles/igem-hoodie.jpg', thumbnail: '/roles/thumbnails/igem-hoodie.jpg', caption: 'The team hoodie we designed' },
    ],
  },
]
