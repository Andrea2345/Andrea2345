import { useState } from 'react'
import { NAV_PAGES, SOCIALS, FOOTER_TAGLINE, BUSINESS_ENQUIRIES_EMAIL } from '../data.js'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <footer className="border-t border-white/10 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-5">
        <h2 className="font-display text-4xl md:text-6xl mb-12">
          {FOOTER_TAGLINE.replace(' the fight.', '')}
          <span className="text-papaya"> the fight.</span>
        </h2>

        <div className="grid gap-10 md:grid-cols-4 mb-16">
          <div>
            <h3 className="uppercase text-sm tracking-widest text-white/50 mb-4">Pages</h3>
            <ul className="space-y-2">
              {NAV_PAGES.map((p) => (
                <li key={p.label}>
                  <a href={p.href} className="hover:text-papaya transition-colors">
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="uppercase text-sm tracking-widest text-white/50 mb-4">Follow On</h3>
            <ul className="space-y-2">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-papaya transition-colors">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="uppercase text-sm tracking-widest text-white/50 mb-4">Business Enquiries</h3>
            <a href={`mailto:${BUSINESS_ENQUIRIES_EMAIL}`} className="hover:text-papaya transition-colors break-all">
              {BUSINESS_ENQUIRIES_EMAIL}
            </a>
          </div>

          <div>
            <h3 className="uppercase text-sm tracking-widest text-white/50 mb-4">Sign Up</h3>
            {submitted ? (
              <p className="text-papaya text-sm">Thanks — you&apos;re on the list!</p>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="min-w-0 flex-1 bg-transparent border border-white/30 rounded-full px-4 py-2 text-sm placeholder:text-white/40 focus:outline-none focus:border-papaya"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-papaya text-ink text-sm font-semibold hover:bg-papaya-light transition-colors"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/50">
          <p>&copy; {new Date().getFullYear()} Lando Norris. All rights reserved</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-papaya transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-papaya transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
