import { Link } from 'react-router-dom'
import { formatDate } from '../utils'
import { ArrowRight } from 'lucide-react'

interface BlogCardProps {
  title: string
  excerpt: string
  date: Date
  author: string
  image: string
  category: string
  slug: string
  index?: number
}

const getBlogImage = (imageName: string) => {
  // Usar imagens reais do blog baseadas no nome
  const images: Record<string, string> = {
    'Truck': 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=400&fit=crop',
    'Leaf': 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=400&fit=crop',
    'Package': 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=400&fit=crop',
    'DollarSign': 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=400&fit=crop',
    'BarChart3': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
    'Cpu': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop',
  }
  const imageUrl = images[imageName] || 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=400&fit=crop'
  return <img src={imageUrl} alt="Y&G Transportes Blog" className="w-full h-full object-cover" />
}

export default function BlogCard({ 
  title, 
  excerpt, 
  date, 
  author, 
  image, 
  category, 
  slug,
  index = 0 
}: BlogCardProps) {
  return (
    <article 
      className="group overflow-hidden rounded-lg border border-brand-primary/20 hover:border-brand-primary/50 bg-gradient-to-br from-dark-900/50 to-dark-950/50 hover:shadow-lg hover:shadow-brand-primary/20 transition-all duration-300 flex flex-col h-full"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 overflow-hidden group-hover:scale-110 transition-transform duration-300">
        {getBlogImage(image)}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow space-y-4">
        {/* Category & Date */}
        <div className="flex items-center justify-between text-xs">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary font-semibold">
            {category}
          </span>
          <span className="text-gray-500">{formatDate(date)}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold line-clamp-2 group-hover:text-brand-primary transition">
          {title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-gray-400 line-clamp-3 flex-grow">
          {excerpt}
        </p>

        {/* Author & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-brand-primary/10">
          <small className="text-gray-500">Por {author}</small>
          <Link 
            to={`/blog/${slug}`}
            className="text-brand-primary text-sm font-semibold hover:text-brand-accent transition inline-flex items-center gap-1"
          >
            Ler Mais
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  )
}
