
import { useParams, Link } from 'react-router-dom'
import { posts } from '../blog/posts'

export default function Post() {
  const { slug } = useParams()
  const post = posts.find(p => p.slug === slug)

  if (!post) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-brand-navy">Post not found</h2>
        <Link to="/blog" className="underline text-brand-teal mt-3 inline-block">Back to Blog</Link>
      </section>
    )
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-16">
      <Link to="/blog" className="underline text-brand-teal">&larr; Back</Link>
      <h1 className="text-4xl font-extrabold text-brand-navy mt-4">{post.title}</h1>
      <div className="text-xs text-brand-gray mt-2">{new Date(post.date).toLocaleDateString()}</div>
      <div className="prose prose-slate max-w-none mt-6" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  )
}
