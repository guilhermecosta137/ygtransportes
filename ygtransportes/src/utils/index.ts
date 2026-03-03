import DOMPurify from 'dompurify'
import { z } from 'zod'

// Sanitização HTML
export const sanitizeHTML = (html: string): string => {
  return DOMPurify.sanitize(html, { ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'br', 'p', 'a'] })
}

// Sanitização de texto
export const sanitizeText = (text: string): string => {
  return text.replace(/[<>]/g, '').trim()
}

// Validação de Email
const emailSchema = z.string().email('Email inválido')

export const validateEmail = (email: string): boolean => {
  try {
    emailSchema.parse(email)
    return true
  } catch {
    return false
  }
}

// Validação de Telefone
const phoneSchema = z.string().regex(/^\+?[\d\s-()]+$/, 'Telefone inválido')

export const validatePhone = (phone: string): boolean => {
  try {
    phoneSchema.parse(phone)
    return true
  } catch {
    return false
  }
}

// Máscara de Telefone
export const formatPhone = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length <= 2) return cleaned
  if (cleaned.length <= 6) return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2)}`
  if (cleaned.length <= 10) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(6)}`
  }
  return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7, 11)}`
}

// Validação de Formulário de Contato
export const contactFormSchema = z.object({
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres').max(100),
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
  subject: z.string().min(5, 'Assunto deve ter no mínimo 5 caracteres').max(100),
  message: z.string().min(10, 'Mensagem deve ter no mínimo 10 caracteres').max(1000),
})

export type ContactFormData = z.infer<typeof contactFormSchema>

// Validação de Orçamento
export const quoteFormSchema = z.object({
  name: z.string().min(3, 'Nome é obrigatório'),
  email: z.string().email('Email inválido'),
  phone: z.string().regex(/^\+?[\d\s-()]+$/, 'Telefone inválido'),
  origin: z.string().min(2, 'Origem é obrigatória'),
  destination: z.string().min(2, 'Destino é obrigatório'),
  weight: z.number().positive('Peso deve ser maior que 0'),
  description: z.string().min(10, 'Descrição é obrigatória'),
})

export type QuoteFormData = z.infer<typeof quoteFormSchema>

// Formatação de Data
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('pt-BR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

// Formatação de Moeda
export const formatCurrency = (value: number, locale = 'pt-BR'): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

// Delay para throttling
export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Check if element is mobile
export const isMobile = (): boolean => {
  return window.innerWidth < 768
}

// Scroll para elemento
export const scrollToElement = (elementId: string) => {
  const element = document.getElementById(elementId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
