import type { Role } from '../types'

export const experience: Role[] = [
  {
    organization: 'TELUS',
    title: 'Software Engineer Intern',
    logo: '/logos/telus.png',
    period: {
      start: new Date(2026, 0),
      end: new Date(2026, 7),
    },
    skills: ['React', 'TypeScript', 'Redux', 'Node.js', 'Ruby', 'PostgreSQL'],
    details: [
      'Shipped a billing and analytics platform for TELUS Health Virtual Care.',
      'Replaced a manual Google Sheets billing workflow with a Stripe-integrated system, reducing processing time by 81% while automating invoicing and eliminating production outages and data retention limitations.',
      'Built a real-time analytics dashboard to monitor clinician activity and performance metrics, developing new backend endpoints, database queries, and UI components to surface operational insights and improve clinician utilization.',
      'Implemented PIPEDA-compliant tokenization and role-based access control to protect sensitive patient health information.',
    ],
    images: [
      { src: '/roles/telus-world-cup.jpg', thumbnail: '/roles/thumbnails/telus-world-cup.jpg', caption: 'FIFA World Cup watch party' },
      { src: '/roles/telus-scavenger-hunt.jpg', thumbnail: '/roles/thumbnails/telus-scavenger-hunt.jpg', caption: 'Downtown scavenger hunt' },
      { src: '/roles/telus-room.jpg', thumbnail: '/roles/thumbnails/telus-room.jpg', caption: 'Working from the downtown Vancouver office' },
      { src: '/roles/telus-costco.jpg', thumbnail: '/roles/thumbnails/telus-costco.jpg', caption: 'Costco lunch' },
    ],
  },
  {
    organization: 'SMART Technologies',
    title: 'Software Engineer Intern',
    logo: '/logos/smart-technologies.png',
    period: {
      start: new Date(2024, 8),
      end: new Date(2025, 7),
    },
    skills: ['Vue.js', 'JavaScript', 'TypeScript', 'Jest', 'Firebase', 'AWS', 'TeamCity', 'Splunk'],
    details: [
      'Developed solutions for Lumio, a cloud-based edtech platform enhancing digital learning worldwide.',
      'Launched the #1 user-requested feature, redefining daily instructional workflows through isolated sessions that enable lesson reuse and prevent cross-class data overlap, earning a 96% post-launch satisfaction rating.',
      'Wrote Jest tests with 80%+ coverage, partnered with QA to validate changes, and monitored production health with Splunk.',
      'Automated build, test, and deployment processes with TeamCity pipelines to support daily production pushes.',
    ],
    images: [
      { src: '/roles/smart-technologies-sign.jpg', thumbnail: '/roles/thumbnails/smart-technologies-sign.jpg', caption: 'Company logo' },
      { src: '/roles/smart-technologies-showroom.jpg', thumbnail: '/roles/thumbnails/smart-technologies-showroom.jpg', caption: 'SMART Board showroom' },
      { src: '/roles/smart-technologies-room.jpg', thumbnail: '/roles/thumbnails/smart-technologies-room.jpg', caption: 'Working from the downtown Calgary office' },
      { src: '/roles/smart-technologies-cake.jpg', thumbnail: '/roles/thumbnails/smart-technologies-cake.jpg', caption: 'Widget feature launch cake' },
    ],
  },
]
