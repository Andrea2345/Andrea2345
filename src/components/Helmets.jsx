import { HELMETS } from '../data.js'

export default function Helmets() {
  return (
    <section id="helmets" className="py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5">
        <h2 className="font-display text-4xl md:text-6xl mb-2">
          Helmets <span className="text-papaya">Hall of Fame</span>
        </h2>
        <p className="max-w-xl text-white/70 text-lg mb-12">
          From his iconic blobs to innovative one-off designs, Lando has always been passionate
          about designing innovative and memorable helmets.
        </p>

        <div className="flex gap-4 overflow-x-auto snap-row pb-4 -mx-5 px-5">
          {HELMETS.map((h, i) => (
            <div
              key={`${h.name}-${i}`}
              className="shrink-0 w-40 rounded-xl border border-white/10 overflow-hidden"
            >
              <div className="photo-placeholder h-40" />
              <div className="p-3">
                <p className="font-semibold">{h.name}</p>
                <p className="text-white/50 text-sm">{h.year}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="max-w-xl text-white/70 mt-12 mb-6">
          See more helmets and highlights from Lando on the track.
        </p>

        <div className="flex flex-wrap gap-4">
          <a href="#on-track" className="px-6 py-3 rounded-full border border-white/30 uppercase text-sm tracking-wide hover:border-papaya hover:text-papaya transition-colors">
            View on Track
          </a>
          <a href="#store" className="px-6 py-3 rounded-full bg-papaya text-ink font-semibold uppercase text-sm tracking-wide hover:bg-papaya-light transition-colors">
            Lando Store
          </a>
        </div>
      </div>
    </section>
  )
}
