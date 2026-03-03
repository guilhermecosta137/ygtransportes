import BrandName from '../components/BrandName'
import Stats from '../components/Stats'
import { stats } from '../utils/data'
import { Map, Lock, Phone, DollarSign, Award, Truck } from 'lucide-react'

export default function Sobre() {
  return (
    <main>
      {/* História */}
      <section className="py-16">
        <div className="section-container grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <div className="space-y-2">
              <span className="inline-block px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-semibold">
                NOSSA HISTÓRIA
              </span>
              <h2 className="section-title">4 Anos de Compromisso e Excelência</h2>
            </div>

            <div className="space-y-3 text-gray-300">
              <p>
                Fundada em 2022, a <BrandName /> nasceu da visão derecer logística de qualidade, 
                pontualidade e comprometimento profissional para pessoas físicas e empresas.
              </p>
              <p>
                Durante 4 anos, construímos uma reputação sólida através de entregas confiáveis, 
                equipes dedicadas e tecnologia inovadora.
              </p>
              <p>
                Hoje, atuamos em Juiz de Fora e região, conectando negócios e oportunidades com segurança e profissionalismo.
              </p>
            </div>

            <div className="space-y-2 pt-4">
              <h4 className="font-bold text-lg">Nossos Valores</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
                  Segurança e confiabilidade acima de tudo
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
                  Pontualidade em cada entrega
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
                  Atendimento ao cliente excepcional
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
                  Inovação contínua em processos
                </li>
              </ul>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-lg bg-gradient-to-br from-brand-primary/20 to-brand-accent/20 border border-brand-primary/30 flex items-center justify-center overflow-hidden">
              <img 
                src="/y&gtra.png" 
                alt="Y&G Transportes"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-primary/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* Números - usando componente Stats */}
      <Stats stats={stats} />

      {/* Diferenciais */}
      <section className="py-16 bg-gradient-to-r from-brand-primary/5 to-brand-accent/5 border-y border-brand-primary/20">
        <div className="section-container space-y-10">
          <div className="text-center space-y-4">
            <h2 className="section-title">Por Que Escolher a <BrandName />?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-6 rounded-lg border border-brand-primary/20 hover:border-brand-primary/50 bg-dark-900/50 text-center space-y-3 hover:shadow-lg transition">
              <Award size={40} className="text-brand-primary mx-auto" />
              <h4 className="font-bold">Experiência Comprovada</h4>
              <p className="text-sm text-gray-400">4 anos transportando com segurança e profissionalismo</p>
            </div>
            <div className="p-6 rounded-lg border border-brand-primary/20 hover:border-brand-primary/50 bg-dark-900/50 text-center space-y-3 hover:shadow-lg transition">
              <Map size={40} className="text-brand-primary mx-auto" />
              <h4 className="font-bold">Atendimento Regional</h4>
              <p className="text-sm text-gray-400">Atendemos mais de 15 cidades na região de Juiz de Fora</p>
            </div>
            <div className="p-6 rounded-lg border border-brand-primary/20 hover:border-brand-primary/50 bg-dark-900/50 text-center space-y-3 hover:shadow-lg transition">
              <Truck size={40} className="text-brand-primary mx-auto" />
              <h4 className="font-bold">Tecnologia Avançada</h4>
              <p className="text-sm text-gray-400">Rastreamento real-time e sistemas modernos de logística</p>
            </div>
            <div className="p-6 rounded-lg border border-brand-primary/20 hover:border-brand-primary/50 bg-dark-900/50 text-center space-y-3 hover:shadow-lg transition">
              <Lock size={40} className="text-brand-primary mx-auto" />
              <h4 className="font-bold">Segurança Garantida</h4>
              <p className="text-sm text-gray-400">Frota atualizada e equipe treinada para proteger sua carga</p>
            </div>
            <div className="p-6 rounded-lg border border-brand-primary/20 hover:border-brand-primary/50 bg-dark-900/50 text-center space-y-3 hover:shadow-lg transition">
              <Phone size={40} className="text-brand-primary mx-auto" />
              <h4 className="font-bold">Atendimento 24/7</h4>
              <p className="text-sm text-gray-400">Sempre disponível para resolver qualquer questão</p>
            </div>
            <div className="p-6 rounded-lg border border-brand-primary/20 hover:border-brand-primary/50 bg-dark-900/50 text-center space-y-3 hover:shadow-lg transition">
              <DollarSign size={40} className="text-brand-primary mx-auto" />
              <h4 className="font-bold">Preços Competitivos</h4>
              <p className="text-sm text-gray-400">Tarifas justas com qualidade garantida em cada entrega</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
