
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <h2 className="text-2xl font-bold text-brand-navy">Page not found</h2>
      <Link to="/" className="underline text-brand-teal mt-3 inline-block">Go home</Link>
    </section>
  )
}
