export interface Contact {
  label: string
  link: string
  icon: string
}

export interface Education {
  school: string
  major: string
  period: {
    start: Date
    end: Date
  }
}

export interface Image {
  src: string
  thumbnail: string
  caption?: string
}

export interface Gallery {
  [key: string]: Image[]
}

export interface Role {
  organization: string
  title: string
  logo: string
  period: {
    start: Date
    end?: Date
  }
  skills: string[]
  details: string[]
  images: Image[]
}

export interface Project {
  name: string
  link: string
  thumbnail: Image
  skills: string[]
}
