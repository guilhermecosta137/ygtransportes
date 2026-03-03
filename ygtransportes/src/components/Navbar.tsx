import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { companyData } from '../utils/data'
import BrandName from './BrandName'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  const links = [
    { label: 'Home', href: '/' },
    { label: 'Sobre', href: '/sobre' },
    { label: 'Serviços', href: '/servicos' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contato', href: '/contato' },
  ]

  const toggleMenu = () => {
    setIsOpen(!isOpen)
    if (!isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }

  const closeMenu = () => {
    setIsOpen(false)
    document.body.style.overflow = 'unset'
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-dark-950/95 border-b border-brand-primary/20">
        <div className="section-container">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition">
              <img 
                src="/y&g1.png" 
                alt="Y&G Transportes"
                className="h-12 w-auto object-contain"
              />
              <BrandName onlyTransportes className="text-sm leading-tight italic tracking-wider block" />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'text-brand-primary'
                      : 'text-white hover:text-brand-primary'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA & Mobile Menu Toggle */}
            <div className="flex items-center gap-4">
              <a
                href={`https://wa.me/${companyData.whatsapp}?text=Olá! Gostaria de saber mais sobre os serviços.`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:block btn-primary text-sm"
              >
                Fale Conosco
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMenu}
                className="md:hidden p-2 hover:bg-brand-primary/10 rounded-lg transition text-white"
                aria-label="Menu"
                type="button"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 top-20 z-40 bg-dark-950"
          style={{ display: 'block' }}
        >
          <div className="p-4 pt-8">
            <div className="space-y-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={closeMenu}
                  className={`block py-4 px-4 rounded-lg transition text-lg font-medium ${
                    isActive(link.href)
                      ? 'bg-brand-primary/10 text-brand-primary'
                      : 'text-white hover:bg-brand-primary/10'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`https://wa.me/${companyData.whatsapp}?text=Olá! Gostaria de saber mais sobre os serviços.`}
                target="_blank"
                rel="noopener noreferrer"
                className="block btn-primary text-center mt-4"
                onClick={closeMenu}
              >
                Fale Conosco
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
