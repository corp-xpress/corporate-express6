
export default function Contact() {
  return (
    <section className="max-w-2xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-brand-navy">Contact</h2>
      <form
        action="https://formspree.io/f/xwpnkapw"
        method="POST"
        className="mt-8 space-y-4 bg-white p-6 rounded-2xl border"
      >
        <input type="text" name="name" placeholder="Full name" required className="w-full border rounded-xl px-4 py-3" />
        <input type="email" name="email" placeholder="Email" required className="w-full border rounded-xl px-4 py-3" />
        <input type="tel" name="phone" placeholder="Phone" className="w-full border rounded-xl px-4 py-3" />
        <textarea name="message" placeholder="How can we help?" rows="5" required className="w-full border rounded-xl px-4 py-3"></textarea>
        <input type="text" name="_gotcha" className="hidden" aria-hidden="true" />
        <button className="px-5 py-3 rounded-xl bg-brand-teal text-white font-medium">Send Message</button>
      </form>
      <div className="mt-6 text-brand-gray text-sm">
        <p>Corporate Express, 1563 61st Street Brooklyn NY 11219</p>
        <p><a className="underline" href="mailto:info@corp-xpress.com">info@corp-xpress.com</a> • <a className="underline" href="tel:19173703545">917-370-3545</a></p>
      </div>
    </section>
  )
}
