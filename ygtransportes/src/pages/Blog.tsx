import BlogCard from '../components/BlogCard'
import { blogPosts } from '../utils/data'

export default function Blog() {
  return (
    <main>
      {/* Blog Posts - without Hero title to save space */}
      <section className="py-10">
        <div className="section-container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, idx) => (
              <BlogCard key={post.id} {...post} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
