
export default function Pricing() {
  const tiers = [
    { name: 'LLC', price: '$125 + state fees' },
    { name: 'C‑Corp', price: '$125 + state fees' },
    { name: 'S‑Corp', price: '$149 + state fees' },
    { name: 'DBA', price: '$50 + state fees' },
    { name: 'LLC + Albani Express Publishing', price: '$750 total' },
  ]

  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-brand-navy">Pricing</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {tiers.map((t) => (
          <div key={t.name} className="rounded-2xl border p-6 bg-white flex flex-col">
            <h3 className="text-lg font-semibold text-brand-navy">{t.name}</h3>
            <div className="mt-3 text-2xl font-extrabold text-brand-teal">{t.price}</div>
            <div className="mt-4 text-sm text-brand-gray">Includes filing, name check, docs, and basic compliance setup.</div>
          </div>
        ))}
      </div>
    </section>
  )
}
