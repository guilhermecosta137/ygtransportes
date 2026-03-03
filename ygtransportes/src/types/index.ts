export interface NavLink {
  label: string
  href: string
  icon?: React.ReactNode
}

export interface Service {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  features: string[]
  whatsappMessage?: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  image: string
}

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  date: Date
  author: string
  image: string
  category: string
  slug: string
}

export interface ContactData {
  name: string
  email: string
  phone?: string
  message: string
  subject: string
}

export interface FilialInfo {
  city: string
  state: string
  phone: string[]
  email: string
  address?: string
}

export interface Partner {
  id: string
  name: string
  logo: string
  url?: string
}

export interface Stats {
  label: string
  value: string | number
  suffix?: string
}
