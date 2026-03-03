import Hero from '../components/Hero'
import Stats from '../components/Stats'
import ServiceCard from '../components/ServiceCard'
import BlogCard from '../components/BlogCard'
import { stats, services, blogPosts, partners } from '../utils/data'
import { ShoppingCart, ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <Hero />

      {/* Stats */}
      <Stats stats={stats} />

      {/* Serviços */}
      <section id="servicos" className="py-20">
        <div className="section-container space-y-12">
          <div className="text-center space-y-4">
            <h2 className="section-title">Nossos Serviços de Logística</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Soluções de transporte especializadas para suas necessidades de negócio
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <ServiceCard key={service.id} {...service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Parceiros */}
      <section className="py-20 bg-gradient-to-r from-brand-primary/5 to-brand-accent/5 border-y border-brand-primary/20">
        <div className="section-container space-y-12">
          <div className="text-center space-y-4">
            <h2 className="section-title">Veículos Agregados no Mercado Livre</h2>
            <p className="text-gray-300">Serviços de logística com qualidade e pontualidade</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {partners.map((partner) => (
              <div 
                key={partner.id}
                className="p-8 rounded-lg border border-brand-primary/20 hover:border-brand-primary/50 bg-dark-900/50 text-center transition-all hover:shadow-lg hover:shadow-brand-primary/10"
              >
                <div className="mb-3">
                  {partner.logo === 'ShoppingCart' ? (
                    <ShoppingCart size={40} className="text-brand-primary mx-auto" />
                  ) : (
                    <div className="text-4xl">{partner.logo}</div>
                  )}
                </div>
                <p className="font-semibold text-sm">{partner.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20">
        <div className="section-container space-y-12">
          <div className="text-center space-y-4">
            <h2 className="section-title">Fique Por Dentro das Novidades</h2>
            <p className="text-gray-300">Dicas, notícias e tendências do mundo da logística</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.map((post, idx) => (
              <BlogCard key={post.id} {...post} index={idx} />
            ))}
          </div>

          <div className="text-center pt-12">
            <a href="/blog" className="btn-primary inline-flex items-center gap-2">
              Ver Todos os Artigos
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
