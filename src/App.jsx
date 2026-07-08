import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import CardSwap, { Card } from './CardSwap'

// ---------------------------------------------------------------------------
// CONTENUTO — sostituisci questi placeholder con i dati reali della playlist.
// ---------------------------------------------------------------------------
const CONFIG = {
  birthDate: '00.00.0000', // es. "14.02.2021"
  totalMinutes: 0, // durata totale in minuti, es. 412
  artistsCount: 0, // numero di artisti distinti, es. 63
  playlistUrl: '#', // link Spotify / Apple Music
  tracklist: [
    { artist: 'ARTISTA 01', title: 'Titolo traccia' },
    { artist: 'ARTISTA 02', title: 'Titolo traccia' },
    { artist: 'ARTISTA 03', title: 'Titolo traccia' },
    { artist: 'ARTISTA 04', title: 'Titolo traccia' },
    { artist: 'ARTISTA 05', title: 'Titolo traccia' },
    { artist: 'ARTISTA 06', title: 'Titolo traccia' },
  ],
}

const ACCENTS = ['text-electric-blue', 'text-acid-yellow', 'text-pink', 'text-purple']

// --- utilità -----------------------------------------------------------

function useCountUp(target, inView, duration = 1400) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration])

  return value
}

function SplitReveal({ text, className = '', stagger = 0.03, once = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, amount: 0.6 })

  return (
    <span ref={ref} className={`inline-block overflow-hidden ${className}`}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: '110%', opacity: 0 }}
          animate={inView ? { y: '0%', opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: i * stagger, ease: [0.16, 1, 0.3, 1] }}
        >
          {char === ' ' ? ' ' : char}
        </motion.span>
      ))}
    </span>
  )
}

// --- sezioni -------------------------------------------------------------

function Hero() {
  const digits = ['8', '8', '8']
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_20%,rgba(26,111,255,0.18),transparent_60%)]" />
      <div className="flex select-none font-display leading-none tracking-tighter">
        {digits.map((d, i) => (
          <motion.span
            key={i}
            className="text-[26vw] font-extrabold text-cream sm:text-[22vw] md:text-[20vw] animate-flicker"
            style={{ animationDelay: `${i * 0.4}s` }}
            initial={{ y: '120%', rotate: 8, opacity: 0 }}
            animate={{ y: '0%', rotate: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            {d}
          </motion.span>
        ))}
      </div>
      <motion.p
        className="mt-6 max-w-xl font-mono text-sm uppercase tracking-[0.3em] text-electric-blue sm:text-base"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
      >
        Non una playlist. Un archivio di quello che ascoltiamo davvero.
      </motion.p>
      <motion.div
        className="absolute bottom-10 h-16 w-px bg-cream/40"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        style={{ transformOrigin: 'top' }}
      />
    </section>
  )
}

function StatCounter({ label, value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const count = useCountUp(value, inView)

  return (
    <div ref={ref} className="flex flex-1 flex-col items-center gap-2 px-6 py-10 text-center">
      <span className="font-mono text-6xl font-bold text-acid-yellow sm:text-7xl">
        {count}
        {suffix}
      </span>
      <span className="font-display text-sm uppercase tracking-[0.25em] text-cream/70">{label}</span>
    </div>
  )
}

function StatStatic({ value, label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <div ref={ref} className="flex flex-1 flex-col items-center gap-2 px-6 py-10 text-center">
      <motion.span
        className="font-mono text-6xl font-bold text-acid-yellow sm:text-7xl"
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        {value}
      </motion.span>
      <span className="font-display text-sm uppercase tracking-[0.25em] text-cream/70">{label}</span>
    </div>
  )
}

function StatsBar() {
  return (
    <section className="border-y-2 border-cream/10 bg-near-black">
      <div className="mx-auto flex max-w-5xl flex-col divide-y-2 divide-cream/10 sm:flex-row sm:divide-x-2 sm:divide-y-0">
        <StatStatic value={CONFIG.birthDate} label="Nata il" />
        <StatCounter label="Minuti totali" value={CONFIG.totalMinutes} suffix="'" />
        <StatCounter label="Artisti dentro" value={CONFIG.artistsCount} suffix="" />
      </div>
    </section>
  )
}

function Tracklist() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      ref={ref}
      className="relative flex flex-col items-center gap-16 px-6 py-32 md:flex-row md:items-start md:justify-between md:px-16"
    >
      <div className="max-w-md">
        <motion.h2
          className="font-display text-5xl font-extrabold uppercase leading-[0.95] text-cream sm:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SplitReveal text="Dentro la" />
          <br />
          <SplitReveal text="scaletta" className="text-electric-blue" stagger={0.025} />
        </motion.h2>
        <motion.p
          className="mt-6 font-mono text-sm text-cream/60"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Alcune delle tracce dentro 888. Passa il mouse per fermare lo stack.
        </motion.p>
      </div>

      <div className="flex h-[480px] w-full items-center justify-center md:w-1/2">
        <CardSwap width={300} height={400} cardDistance={36} verticalDistance={46} skewAmount={5} delay={3200} pauseOnHover>
          {CONFIG.tracklist.map((track, i) => (
            <Card key={i} className="flex flex-col justify-between p-7">
              <span className={`font-mono text-lg ${ACCENTS[i % ACCENTS.length]}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <p className="font-display text-2xl font-bold uppercase leading-tight text-cream">
                  {track.title}
                </p>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-cream/50">
                  {track.artist}
                </p>
              </div>
            </Card>
          ))}
        </CardSwap>
      </div>
    </section>
  )
}

function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section ref={ref} className="flex flex-col items-center gap-8 border-t-2 border-cream/10 px-6 py-32 text-center">
      <motion.h2
        className="font-display text-4xl font-extrabold uppercase text-cream sm:text-6xl"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <SplitReveal text="Premi play." />
      </motion.h2>
      <motion.a
        href={CONFIG.playlistUrl}
        target="_blank"
        rel="noreferrer"
        className="group relative overflow-hidden border-2 border-acid-yellow px-10 py-5 font-mono text-sm uppercase tracking-[0.3em] text-acid-yellow transition-colors hover:text-near-black"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.5 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-acid-yellow transition-transform duration-300 group-hover:scale-x-100" />
        Ascolta 888
      </motion.a>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cream/40">Spotify · Apple Music</p>
    </section>
  )
}

export default function App() {
  return (
    <main className="bg-near-black text-cream">
      <Hero />
      <StatsBar />
      <Tracklist />
      <CTA />
      <footer className="flex items-center justify-center gap-2 border-t-2 border-cream/10 py-8 font-mono text-xs uppercase tracking-[0.3em] text-cream/30">
        <span className="h-1.5 w-1.5 rounded-full bg-hot-red animate-blink" />
        888
      </footer>
    </main>
  )
}
