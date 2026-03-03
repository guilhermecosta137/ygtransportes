import { Link } from 'react-router-dom'
import { Mail, MapPin, Instagram, Facebook } from 'lucide-react'
import { companyData, filials } from '../utils/data'
import BrandName from './BrandName'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  // Filtrar apenas filiais de Juiz de Fora
  const juizDeForaFilials = filials.filter(f => f.city === 'Juiz de Fora')

  return (
    <footer className="bg-gradient-to-b from-dark-950 to-dark-900 border-t border-brand-primary/20">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Empresa */}
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-bold text-lg"><BrandName uppercase /></h3>
              <p className="text-sm text-gray-400">{companyData.slogan}</p>
            </div>
            <div className="flex gap-3">
              <a href={companyData.instagram} target="_blank" rel="noopener noreferrer" className="p-2 bg-brand-primary/10 hover:bg-brand-primary/20 rounded-lg transition">
                <Instagram size={18} className="text-brand-primary" />
              </a>
              <a href={companyData.facebook} target="_blank" rel="noopener noreferrer" className="p-2 bg-brand-primary/10 hover:bg-brand-primary/20 rounded-lg transition">
                <Facebook size={18} className="text-brand-primary" />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider">Navegação</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-brand-primary transition">Home</Link></li>
              <li><Link to="/sobre" className="hover:text-brand-primary transition">Sobre Nós</Link></li>
              <li><Link to="/servicos" className="hover:text-brand-primary transition">Nossos Serviços</Link></li>
              <li><Link to="/blog" className="hover:text-brand-primary transition">Blog</Link></li>
              <li><Link to="/privacidade" className="hover:text-brand-primary transition">Política de Privacidade</Link></li>
            </ul>
          </div>

          {/* Filiais - Juiz de Fora e Região */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider">Juiz de Fora e Região</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {juizDeForaFilials.map((filial) => (
                <li key={filial.city}>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {filial.city} - {filial.state}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider">Fale Conosco</h4>
            <div className="space-y-2 text-sm">
              <a href={`mailto:${companyData.email}`} className="flex items-center gap-2 text-gray-400 hover:text-brand-primary transition">
                <Mail size={16} />
                {companyData.email}
              </a>
              <a 
                href={`https://wa.me/${companyData.whatsapp}?text=Olá! Gostaria de saber mais sobre os serviços.`}
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 text-gray-400 hover:text-brand-primary transition"
              >
                <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-brand-primary/10 py-8"></div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>&copy; {currentYear} <BrandName uppercase />. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
