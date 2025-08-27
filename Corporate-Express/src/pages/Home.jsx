
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-navy">
            Your Fast Track To Incorporation — Start Your Success Now
          </h1>
          <p className="mt-4 text-brand-gray text-lg">
            We form LLCs, C‑Corps, S‑Corps, Partnerships, DBAs, and handle LLC Publishing —
            quickly and correctly.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/intake" className="px-5 py-3 rounded-xl bg-brand-teal text-white font-medium hover:opacity-90">Start Intake</Link>
            <Link to="/pricing" className="px-5 py-3 rounded-xl border border-brand-teal text-brand-teal font-medium hover:bg-brand-teal/10">View Pricing</Link>
          </div>
        </div>
        <div className="p-6 bg-brand-teal/10 rounded-2xl">
          <ul className="space-y-3 text-brand-navy">
            <li>• Fast filings in all 50 states</li>
            <li>• Transparent pricing + state fees</li>
            <li>• Friendly support, real humans</li>
            <li>• Free compliance reminders</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
