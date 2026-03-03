import { Check, Package, Truck, Home, Target, Smartphone, ArrowRight } from 'lucide-react'
import { companyData } from '../utils/data'

interface ServiceCardProps {
  title: string
  description: string
  icon: string
  features: string[]
  whatsappMessage?: string
  index?: number
}

const getIcon = (iconName: string) => {
  const icons: Record<string, JSX.Element> = {
    'Package': <Package size={40} className="text-brand-primary" />,
    'Truck': <Truck size={40} className="text-brand-primary" />,
    'Home': <Home size={40} className="text-brand-primary" />,
    'Target': <Target size={40} className="text-brand-primary" />,
    'Smartphone': <Smartphone size={40} className="text-brand-primary" />,
  }
  return icons[iconName] || <Package size={40} className="text-brand-primary" />
}

export default function ServiceCard({ title, description, icon, features, whatsappMessage, index = 0 }: ServiceCardProps) {
  const handleWhatsAppClick = () => {
    const message = whatsappMessage || 'Olá! Gostaria de saber mais sobre os serviços.'
    const whatsappUrl = `https://wa.me/${companyData.whatsapp}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div 
      className="group p-8 rounded-lg border border-brand-primary/20 hover:border-brand-primary/50 bg-gradient-to-br from-dark-900/50 to-dark-950/50 hover:from-brand-primary/10 hover:to-brand-accent/10 transition-all duration-300 hover:shadow-lg hover:shadow-brand-primary/20"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Icon */}
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {getIcon(icon)}
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold mb-2 group-hover:text-brand-primary transition">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-sm mb-6">
        {description}
      </p>

      {/* Features */}
      <ul className="space-y-2">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
            <Check size={16} className="text-brand-primary flex-shrink-0 mt-0.5" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button 
        onClick={handleWhatsAppClick}
        className="inline-block mt-6 text-brand-primary hover:text-brand-accent text-sm font-semibold transition inline-flex items-center gap-1"
      >
       Saiba Mais
        <ArrowRight size={14} />
      </button>
    </div>
  )
}
