
export default function Services() {
  const items = [
    { name: 'LLC', desc: 'Flexible, simple structure with pass‑through taxation.' },
    { name: 'C‑Corp', desc: 'Fundraising‑friendly structure preferred by investors.' },
    { name: 'S‑Corp', desc: 'Tax election that may reduce self‑employment taxes.' },
    { name: 'Partnership', desc: 'For two or more owners with pass‑through taxation.' },
    { name: 'DBA', desc: 'Operate under a trade name without a new entity.' },
    { name: 'LLC Publishing', desc: 'Albani Express compliant publishing handled for you.' },
  ]

  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-brand-navy">Services</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {items.map((s) => (
          <div key={s.name} className="rounded-2xl border p-5 bg-white">
            <h3 className="font-semibold text-brand-navy">{s.name}</h3>
            <p className="text-sm text-brand-gray mt-1">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
