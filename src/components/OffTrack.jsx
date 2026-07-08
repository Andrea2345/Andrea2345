import Marquee from './Marquee.jsx'
import PhotoCard from './PhotoCard.jsx'

export default function OffTrack() {
  return (
    <section id="off-track" className="py-24 border-t border-white/10 bg-ink-soft/40">
      <div className="max-w-7xl mx-auto px-5">
        <Marquee text="OFF TRACK" className="font-display text-5xl md:text-7xl mb-6" separator="✦" />
        <p className="max-w-xl text-white/70 text-lg mb-12">
          <span className="text-papaya font-semibold">Campaigns</span>, shoots and other such
          promotional materials for fans.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <PhotoCard caption="Battersea, 2024" className="h-56" />
          <PhotoCard caption="High Performance Gala, 2024" className="h-56" />
          <PhotoCard caption="Barcelona, 2024" className="h-56" />
        </div>
      </div>
    </section>
  )
}
