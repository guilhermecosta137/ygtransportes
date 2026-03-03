import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Shield, Lock, Eye, FileText } from 'lucide-react'

export default function Privacidade() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-primary/10 rounded-full mb-6">
                <Shield className="w-8 h-8 text-brand-primary" />
              </div>
              <h1 className="section-title text-brand-primary mb-4">
                Política de Privacidade
              </h1>
              <p className="text-gray-400">
               Última atualização: {new Date().toLocaleDateString('pt-BR')}
              </p>
            </div>

            {/* Content */}
            <div className="space-y-8 text-gray-300">
              <section className="bg-dark-900/50 p-6 rounded-lg border border-brand-primary/20">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-5 h-5 text-brand-primary" />
                  <h2 className="text-xl font-bold text-white">Coleta de Informações</h2>
                </div>
                <p className="text-sm leading-relaxed">
                  A Y&G Transportes收集 através de formulários de contato e comunicação direta com nossos clientes. 
                  Os dados coletados incluem nome, e-mail, telefone e informações necessárias para предоставление de serviços de transporte.
                </p>
              </section>

              <section className="bg-dark-900/50 p-6 rounded-lg border border-brand-primary/20">
                <div className="flex items-center gap-3 mb-4">
                  <Lock className="w-5 h-5 text-brand-primary" />
                  <h2 className="text-xl font-bold text-white">Proteção de Dados</h2>
                </div>
                <p className="text-sm leading-relaxed">
                  Implementamos medidas de segurança técnicas e organizacionais para proteger seus dados pessoais contra 
                  acesso não autorizado, alteração, divulgação ou destruição. Utilizamos criptografia e protocolos de segurança 
                  padrão da indústria.
                </p>
              </section>

              <section className="bg-dark-900/50 p-6 rounded-lg border border-brand-primary/20">
                <div className="flex items-center gap-3 mb-4">
                  <FileText className="w-5 h-5 text-brand-primary" />
                  <h2 className="text-xl font-bold text-white">Uso das Informações</h2>
                </div>
                <p className="text-sm leading-relaxed">
                  As informações coletadas são utilizadas exclusivamente para:
                </p>
                <ul className="list-disc list-inside mt-3 space-y-2 text-sm">
                  <li>Fornecimento de serviços de transporte</li>
                  <li>Comunicação com nossos clientes</li>
                  <li>Processamento de orçamentos</li>
                  <li>Melhoria de nossos serviços</li>
                </ul>
              </section>

              <section className="bg-dark-900/50 p-6 rounded-lg border border-brand-primary/20">
                <h2 className="text-xl font-bold text-white mb-4">Compartilhamento de Dados</h2>
                <p className="text-sm leading-relaxed">
                  Não compartilhamos seus dados pessoais com terceiros, exceto quando necessário para a prestação 
                  de nossos serviços ou quando exigido por lei. Todos os parceiros estão sujeitos a obrigações 
                  de confidencialidade.
                </p>
              </section>

              <section className="bg-dark-900/50 p-6 rounded-lg border border-brand-primary/20">
                <h2 className="text-xl font-bold text-white mb-4">Seus Direitos</h2>
                <p className="text-sm leading-relaxed">
                  Você tem direito a acessar, corrigir ou excluir seus dados pessoais. Para exercer esses direitos, 
                  entre em contato conosco através de nossos canais de atendimento.
                </p>
              </section>

              <section className="bg-dark-900/50 p-6 rounded-lg border border-brand-primary/20">
                <h2 className="text-xl font-bold text-white mb-4">Contato</h2>
                <p className="text-sm leading-relaxed">
                  Se você tiver dúvidas sobre esta Política de Privacidade, entre em contato conosco:
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>Email: contato@yegtransportes.com.br</li>
                  <li>Telefone: (32) 99999-9999</li>
                  <li>Endereço: Juiz de Fora, MG</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
