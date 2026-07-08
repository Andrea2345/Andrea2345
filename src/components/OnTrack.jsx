import Marquee from './Marquee.jsx'
import PhotoCard from './PhotoCard.jsx'

const STATS = [
  { label: 'Race Wins', value: '10+' },
  { label: 'Podiums', value: '40+' },
  { label: 'Pole Positions', value: '15+' },
  { label: 'Seasons at McLaren', value: '7' },
]

export default function OnTrack() {
  return (
    <section id="on-track" className="py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5">
        <Marquee text="ON TRACK" className="font-display text-5xl md:text-7xl mb-6" />
        <p className="max-w-xl text-white/70 text-lg mb-12">
          Most recent <span className="text-papaya font-semibold">results</span>, career stats
          and photos from trackside.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {STATS.map((s) => (
            <div key={s.label} className="border border-white/10 rounded-xl p-5">
              <p className="font-display text-3xl md:text-4xl text-papaya">{s.value}</p>
              <p className="text-white/50 text-sm uppercase tracking-wide mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-4 overflow-x-auto snap-row pb-4">
          <PhotoCard caption="Trackside, Silverstone" className="w-64 h-40" />
          <PhotoCard caption="Race Day, Monza" className="w-64 h-40" />
          <PhotoCard caption="Podium, Spa" className="w-64 h-40" />
        </div>
      </div>
    </section>
  )
}
