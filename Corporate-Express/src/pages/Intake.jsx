
export default function Intake() {
  return (
    <section className="max-w-2xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-brand-navy">Business Intake Form</h2>
      <form
        action="https://formspree.io/f/xwpnkapw"
        method="POST"
        className="mt-8 space-y-4 bg-white p-6 rounded-2xl border"
      >
        <input type="text" name="founder_name" placeholder="Founder full name" required className="w-full border rounded-xl px-4 py-3" />
        <input type="email" name="email" placeholder="Email" required className="w-full border rounded-xl px-4 py-3" />
        <input type="tel" name="phone" placeholder="Phone" className="w-full border rounded-xl px-4 py-3" />
        <input type="text" name="business_name" placeholder="Desired business name" required className="w-full border rounded-xl px-4 py-3" />
        <select name="entity_type" className="w-full border rounded-xl px-4 py-3" required defaultValue="">
          <option value="" disabled>Entity type</option>
          <option>LLC</option>
          <option>C-Corp</option>
          <option>S-Corp</option>
          <option>Partnership</option>
          <option>DBA</option>
        </select>
        <input type="text" name="state" placeholder="State of formation" className="w-full border rounded-xl px-4 py-3" />
        <textarea name="notes" placeholder="Anything else we should know?" rows="5" className="w-full border rounded-xl px-4 py-3"></textarea>
        <input type="text" name="_gotcha" className="hidden" aria-hidden="true" />
        <button className="px-5 py-3 rounded-xl bg-brand-teal text-white font-medium">Submit Intake</button>
      </form>
    </section>
  )
}
