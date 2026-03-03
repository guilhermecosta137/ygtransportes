import ContactForm from '../components/ContactForm'
import { companyData, filials } from '../utils/data'
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, ArrowRight } from 'lucide-react'

export default function Contato() {
  const filial = filials[0]

  return (
    <main>
      {/* Header Section */}
      <section className="py-16 bg-gradient-to-b from-dark-950 to-dark-900">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="section-title gradient-text mb-4 animate-fadeInUp">
              Fale Conosco
            </h1>
            <p className="text-gray-400 text-lg animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
              Estamos prontos para atender suas necessidades logísticas. 
              Entre em contato conosco para orçamentos, dúvidas ou sugestões.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="section-container">
          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {/* Phone Card */}
            <div className="bg-dark-800/50 rounded-xl p-6 border border-brand-primary/20 hover:border-brand-primary/50 transition-all duration-300 group">
              <div className="w-14 h-14 bg-brand-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-brand-primary/20 transition-colors">
                <Phone className="w-7 h-7 text-brand-primary" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">Telefone</h3>
              <a 
                href={`tel:${companyData.phone}`} 
                className="text-gray-400 hover:text-brand-primary transition"
              >
                {companyData.phone}
              </a>
              <p className="text-gray-500 text-sm mt-2">Atendemos de segunda a sábado</p>
            </div>

            {/* Email Card */}
            <div className="bg-dark-800/50 rounded-xl p-6 border border-brand-primary/20 hover:border-brand-primary/50 transition-all duration-300 group">
              <div className="w-14 h-14 bg-brand-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-brand-primary/20 transition-colors">
                <Mail className="w-7 h-7 text-brand-primary" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">Email</h3>
              <a 
                href={`mailto:${companyData.email}`} 
                className="text-gray-400 hover:text-brand-primary transition"
              >
                {companyData.email}
              </a>
              <p className="text-gray-500 text-sm mt-2">Respondemos em até 24 horas</p>
            </div>

            {/* Location Card */}
            <div className="bg-dark-800/50 rounded-xl p-6 border border-brand-primary/20 hover:border-brand-primary/50 transition-all duration-300 group">
              <div className="w-14 h-14 bg-brand-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-brand-primary/20 transition-colors">
                <MapPin className="w-7 h-7 text-brand-primary" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">Localização</h3>
              <p className="text-gray-400">
                {filial.city} - {filial.state}
              </p>
              <p className="text-gray-500 text-sm mt-2">{filial.address}</p>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wider mb-3">
                  Envie uma Mensagem
                </h2>
                <p className="text-gray-400">
                  Preencha o formulário abaixo que retornaremos em breve
                </p>
              </div>

              <ContactForm />

              {/* Quick Contact Links */}
              <div className="flex flex-wrap gap-4 mt-8">
                <a 
                  href={`https://wa.me/${companyData.whatsapp}?text=Olá! Gostaria de saber mais sobre os serviços.`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-green-600/20 text-green-400 rounded-lg hover:bg-green-600/30 transition"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Falar no WhatsApp
                </a>
                <a 
                  href={companyData.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-pink-600/20 text-pink-400 rounded-lg hover:bg-pink-600/30 transition"
                >
                  <Instagram size={20} />
                  Instagram
                </a>
                <a 
                  href={companyData.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 transition"
                >
                  <Facebook size={20} />
                  Facebook
                </a>
              </div>
            </div>

            {/* Map & Location Info */}
            <div className="space-y-6">
              {/* Map Card */}
              <div className="bg-dark-800/50 rounded-xl overflow-hidden border border-brand-primary/20">
                <div className="aspect-video bg-dark-900/50 relative">
                  {/* Map Placeholder with Overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-dark-900 to-dark-800">
                    <MapPin className="w-16 h-16 text-brand-primary mb-4" />
                    <p className="text-gray-400 text-center px-4">
                      {filial.city} - {filial.state}
                    </p>
                    <p className="text-gray-500 text-sm text-center mt-1">
                      {filial.address}
                    </p>
                  </div>
                  
                  {/* Decorative border effect */}
                  <div className="absolute inset-0 border-2 border-brand-primary/20 m-4 rounded-lg pointer-events-none" />
                </div>
                
                <div className="p-6">
                  <h3 className="text-white font-semibold text-lg mb-2">
                    Nossa Filial
                  </h3>
                  <p className="text-gray-400 mb-4">
                    Estamos localizados em {filial.city}, {filial.state}. 
                    Nossa estrutura está pronta para atender suas necessidades logísticas.
                  </p>
                  <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(filial.address + ', ' + filial.city + ', ' + filial.state)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-brand-primary hover:text-brand-accent transition font-medium"
                  >
                    Ver no Google Maps
                    <ArrowRight size={18} />
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-dark-800/50 rounded-xl p-6 border border-brand-primary/20">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-brand-primary" />
                  <h3 className="text-white font-semibold text-lg">
                    Horário de Funcionamento
                  </h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Segunda - Sexta</span>
                    <span className="text-white font-medium">08:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Sábado</span>
                    <span className="text-white font-medium">08:00 - 12:00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Domingo</span>
                    <span className="text-white font-medium">08:00 - 12:00</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-brand-primary/10">
                  <p className="text-sm text-gray-500">
                    <span className="text-brand-primary">*</span> Mudanças e fretes podem ser agendadas 
                    fora do horário comercial
                  </p>
                </div>
              </div>

              {/* Why Contact Us */}
              <div className="bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 rounded-xl p-6 border border-brand-primary/20">
                <h3 className="text-white font-semibold text-lg mb-3">
                  Por que nos contactar?
                </h3>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-brand-primary">✓</span>
                    <span>Resposta rápida via WhatsApp</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-primary">✓</span>
                    <span>Orçamento sem compromisso</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-primary">✓</span>
                    <span>Atendimento personalizado</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-primary">✓</span>
                    <span>Equipe sempre pronta para ajudar</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
