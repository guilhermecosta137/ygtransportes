import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'
import { companyData } from '../utils/data'

interface FormData {
  nome: string
  telefone: string
  email: string
  mensagem: string
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    nome: '',
    telefone: '',
    email: '',
    mensagem: ''
  })
  const [enviado, setEnviado] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.nome || !formData.mensagem) {
      alert('Por favor, preencha pelo menos seu nome e uma mensagem.')
      return
    }

    // Criar mensagem para WhatsApp
    const mensagemWhatsApp = `Olá! Meu nome é ${formData.nome}.%0A%0ATelefone: ${formData.telefone}%0AEmail: ${formData.email}%0A%0AMensagem: ${formData.mensagem}`
    
    const whatsappUrl = `https://wa.me/${companyData.whatsapp}?text=${mensagemWhatsApp}`
    
    // Abrir WhatsApp em nova aba
    window.open(whatsappUrl, '_blank')
    
    setEnviado(true)
    
    // Reset após 3 segundos
    setTimeout(() => {
      setEnviado(false)
      setFormData({ nome: '', telefone: '', email: '', mensagem: '' })
    }, 3000)
  }

  return (
    <div className="bg-dark-800/50 rounded-xl p-6 border border-brand-primary/10">
      {enviado ? (
        <div className="text-center py-8">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Mensagem Preparada!</h3>
          <p className="text-gray-400">
            Agora é só enviar no WhatsApp que abre automaticamente.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="nome" className="block text-sm font-medium text-gray-300 mb-1">
              Nome *
            </label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              required
              placeholder="Seu nome"
              className="w-full px-4 py-3 bg-dark-900/50 border border-brand-primary/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-brand-primary transition"
            />
          </div>

          <div>
            <label htmlFor="telefone" className="block text-sm font-medium text-gray-300 mb-1">
              Telefone
            </label>
            <input
              type="tel"
              id="telefone"
              name="telefone"
              value={formData.telefone}
              onChange={handleChange}
              placeholder="(00) 00000-0000"
              className="w-full px-4 py-3 bg-dark-900/50 border border-brand-primary/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-brand-primary transition"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="seu@email.com"
              className="w-full px-4 py-3 bg-dark-900/50 border border-brand-primary/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-brand-primary transition"
            />
          </div>

          <div>
            <label htmlFor="mensagem" className="block text-sm font-medium text-gray-300 mb-1">
              Mensagem *
            </label>
            <textarea
              id="mensagem"
              name="mensagem"
              value={formData.mensagem}
              onChange={handleChange}
              required
              rows={4}
              placeholder="Como podemos ajudar?"
              className="w-full px-4 py-3 bg-dark-900/50 border border-brand-primary/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-brand-primary transition resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full btn-primary flex items-center justify-center gap-2 py-3"
          >
            <Send size={18} />
            Enviar Mensagem
          </button>

          <p className="text-xs text-gray-500 text-center">
            Ao enviar, sua mensagem será aberta no WhatsApp para confirmação.
          </p>
        </form>
      )}
    </div>
  )
}
