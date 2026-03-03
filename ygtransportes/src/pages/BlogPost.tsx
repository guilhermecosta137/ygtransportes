import { useParams, Link } from 'react-router-dom'
import { blogPosts } from '../utils/data'
import { formatDate } from '../utils'
import { Package, Truck, Leaf, ArrowLeft } from 'lucide-react'

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Package':
      return <Package size={64} className="text-brand-primary" />
    case 'Truck':
      return <Truck size={64} className="text-brand-primary" />
    case 'Leaf':
      return <Leaf size={64} className="text-brand-primary" />
    default:
      return <Package size={64} className="text-brand-primary" />
  }
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Artigo não encontrado</h1>
          <Link
            to="/blog"
            className="text-brand-primary hover:text-brand-accent transition"
          >
            Voltar ao Blog →
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-950 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-brand-primary hover:text-brand-accent transition mb-8"
        >
          <ArrowLeft size={20} />
          Voltar ao Blog
        </Link>

        {/* Article Header */}
        <article className="bg-gradient-to-br from-dark-900/50 to-dark-950/50 rounded-lg border border-brand-primary/20 overflow-hidden">
          {/* Hero Image */}
          <div className="h-64 md:h-80 bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 flex items-center justify-center">
            {getIcon(post.image)}
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="inline-block px-4 py-1 rounded-full bg-brand-primary/10 text-brand-primary font-semibold">
                {post.category}
              </span>
              <span className="text-gray-500">{formatDate(post.date)}</span>
              <span className="text-gray-500">Por {post.author}</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {post.title}
            </h1>

            {/* Excerpt */}
            <p className="text-xl text-gray-300 mb-8 italic">
              {post.excerpt}
            </p>

            {/* Content */}
            <div className="prose prose-invert max-w-none">
              {post.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-gray-400 leading-relaxed mb-4">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-12 pt-8 border-t border-brand-primary/20">
              <p className="text-gray-300 mb-4">Gostou deste conteúdo? Entre em contato conosco!</p>
              <Link
                to="/contato"
                className="inline-block px-6 py-3 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-accent transition"
              >
                Fale Conosco
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}
