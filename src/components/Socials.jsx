import { SOCIALS } from '../data.js'
import { ICONS } from './Icons.jsx'

export default function Socials() {
  return (
    <section className="py-24 border-t border-white/10 bg-ink-soft/40">
      <div className="max-w-7xl mx-auto px-5">
        <h2 className="font-display text-4xl md:text-6xl mb-2">
          What&apos;s Up <span className="text-papaya">on Socials</span>
        </h2>
        <p className="text-white/70 text-lg mb-10">Follow Lando on social media</p>

        <div className="flex flex-wrap gap-4">
          {SOCIALS.map((s) => {
            const Icon = ICONS[s.icon]
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 hover:border-papaya hover:text-papaya transition-colors"
              >
                <Icon className="w-5 h-5" />
                <span className="uppercase text-sm tracking-wide">{s.label}</span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
