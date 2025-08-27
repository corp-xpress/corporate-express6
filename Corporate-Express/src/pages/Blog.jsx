
import { Link } from 'react-router-dom'
import { posts } from '../blog/posts'

export default function Blog() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-brand-navy">Blog</h2>
      <div className="mt-8 space-y-6">
        {posts.map((p) => (
          <article key={p.slug} className="border rounded-2xl p-5 bg-white">
            <h3 className="text-xl font-semibold text-brand-navy">
              <Link className="underline" to={`/blog/${p.slug}`}>{p.title}</Link>
            </h3>
            <div className="text-xs text-brand-gray mt-1">{new Date(p.date).toLocaleDateString()}</div>
            <p className="mt-2 text-brand-gray">{p.excerpt}</p>
            <Link to={`/blog/${p.slug}`} className="inline-block mt-3 text-brand-teal underline">Read more</Link>
          </article>
        ))}
      </div>
    </section>
  )
}
