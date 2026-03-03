interface BrandNameProps {
  className?: string
  uppercase?: boolean
  onlyTransportes?: boolean
}

export default function BrandName({ className = '', uppercase = false, onlyTransportes = false }: BrandNameProps) {
  if (onlyTransportes) {
    return (
      <span className={`font-bold ${className}`}>
        <span className="text-xs">TRANSPORTES</span>
      </span>
    )
  }
  
  return (
    <span className={`font-bold ${className}`}>
      Y<span className="text-brand-primary text-xs mx-0.5">&</span>G
      {uppercase && <span className="text-xs ml-1">TRANSPORTES</span>}
    </span>
  )
}
