interface StatsProps {
  stats: Array<{
    label: string
    value: string | number
    suffix?: string
  }>
}

export default function Stats({ stats }: StatsProps) {
  return (
    <section className="py-12 bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 border-y border-brand-primary/20">
      <div className="section-container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center space-y-2 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl md:text-5xl font-bold gradient-text">
                  {stat.value}
                </span>
                {stat.suffix && <span className="text-xl text-brand-primary">{stat.suffix}</span>}
              </div>
              <p className="text-sm md:text-base text-gray-300 group-hover:text-brand-primary transition">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
