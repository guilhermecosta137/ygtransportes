import { useEffect, useState } from 'react'

interface HeroProps {
  title?: string
  cta?: boolean
}

export default function Hero({ 
  title = 'Transporte Urbano e Regional com Excelência', 
  cta = true 
}: HeroProps) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-4">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Parallax Background */}
      <div 
        className="absolute inset-0 -z-5"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <svg className="absolute top-0 left-0 w-full h-full opacity-10" viewBox="0 0 1440 320">
          <path fill="currentColor" fillOpacity="0.1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,144C672,160,768,224,864,224C960,224,1056,160,1152,144C1248,128,1344,160,1392,176L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      {/* Content */}
      <div className="section-container text-center space-y-6 py-6">
        <div className="space-y-3 animate-fadeInUp">
          <h1 className="section-title text-brand-primary mb-2">
            {title}
          </h1>
        </div>

        {cta && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2 animate-slideInUp">
            {/* Texto sobre a YG com imagem do mapa - mapa na direita, texto na esquerda */}
            <div className="flex flex-col sm:flex-row items-center gap-6 bg-dark-900/50 backdrop-blur-sm p-5 rounded-lg border border-brand-primary/20 max-w-5xl w-full">
              <div className="text-left order-2 sm:order-1 flex-1">
                <p className="text-gray-300 text-sm leading-relaxed">
                  <span className="text-brand-primary font-semibold">Prestação de serviços de logística</span> com veículos de pequeno porte para empresas, comércios e residências. 
                  Cargas fracionadas, entregas urbanas, mudanças, fretes e logística personalizada com segurança e pontualidade.
                </p>
                <p className="text-brand-primary font-semibold mt-3 text-sm">
                  Atendemos Juiz de Fora e Região
                </p>
              </div>
              <img 
                src="/mapatranspa.png" 
                alt="Mapa de Atuação - Y&G Transportes" 
                className="h-40 w-auto object-contain rounded order-1 sm:order-2 flex-shrink-0"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
