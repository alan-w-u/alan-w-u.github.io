export const sections = [
  'home',
  'about',
  'experience',
  'projects',
  'involvement',
  'contact',
] as const

export type SectionId = (typeof sections)[number]
