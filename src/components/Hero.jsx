import Marquee from './Marquee.jsx'
import PhotoCard from './PhotoCard.jsx'
import { HERO_QUOTE, HERO_MOMENTS, NEXT_RACE, CAREER_QUOTE, ORIGIN_QUOTE } from '../data.js'

function HighlightedQuote() {
  return (
    <p className="font-display text-2xl sm:text-3xl md:text-4xl leading-tight max-w-3xl">
      {HERO_QUOTE.lines.map((line, i) => (
        <span key={i} className="block">
          {line.split(' ').map((word, j) => {
            const clean = word.replace(/[.,]/g, '')
            const isHighlight = HERO_QUOTE.highlight.includes(clean)
            return (
              <span key={j} className={isHighlight ? 'text-papaya' : ''}>
                {word}{' '}
              </span>
            )
          })}
        </span>
      ))}
    </p>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative pt-28 pb-20">
      <Marquee text="MCLAREN F1 SINCE 2019" className="text-white/40 text-sm md:text-base mb-10 border-y border-white/10 py-3" />

      <div className="max-w-7xl mx-auto px-5">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="text-xs uppercase tracking-widest text-white/50">Next Race</span>
          <span className="px-3 py-1 rounded-full border border-papaya text-papaya text-sm font-semibold uppercase">
            {NEXT_RACE.name} {NEXT_RACE.type}
          </span>
        </div>

        <h1 className="font-display text-5xl sm:text-6xl md:text-8xl leading-[0.95] mb-3">
          LANDO
          <br />
          <span className="text-papaya">NORRIS</span>
        </h1>
        <p className="uppercase tracking-[0.3em] text-white/50 text-sm mb-12">
          2025 McLaren Formula 1 Driver
        </p>

        <HighlightedQuote />

        <div className="mt-16 -mx-5 px-5 flex gap-4 overflow-x-auto snap-row pb-4">
          {HERO_MOMENTS.map((m, i) => (
            <PhotoCard key={i} caption={m.caption} className="w-56 h-72" />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-10 mt-16">
          <blockquote className="border-l-2 border-papaya pl-5 text-lg md:text-xl text-white/90">
            {CAREER_QUOTE}
          </blockquote>
          <blockquote className="border-l-2 border-papaya pl-5 text-lg md:text-xl text-white/90">
            {ORIGIN_QUOTE}
          </blockquote>
        </div>
      </div>
    </section>
  )
}
