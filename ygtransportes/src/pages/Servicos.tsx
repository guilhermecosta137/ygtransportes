import ServiceCard from '../components/ServiceCard'
import { services } from '../utils/data'

export default function Servicos() {
  return (
    <main>
      {/* Services Grid - without Hero title to save space */}
      <section className="py-10">
        <div className="section-container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, idx) => (
              <ServiceCard key={service.title} {...service} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
