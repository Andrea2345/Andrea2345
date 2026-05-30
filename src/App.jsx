import { useState, useEffect } from 'react'

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSpec, setActiveSpec] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Nav */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10' : ''}`}>
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <AppleLogo />
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            {['Mac', 'iPhone', 'iPad', 'Watch', 'Vision'].map(item => (
              <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
            ))}
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a href="#buy" className="bg-blue-600 hover:bg-blue-500 transition-colors px-4 py-1.5 rounded-full text-white text-sm font-medium">
              Acquista
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-gray-950" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-6 animate-fade-in">
            Nuovo MacBook Pro
          </p>
          <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none mb-6">
            <span className="bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
              Velocità
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              senza limiti.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Il chip M4 Pro porta una potenza rivoluzionaria in un design ultrasottile.
            Pensato per chi non si accontenta del possibile.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#buy" className="bg-blue-600 hover:bg-blue-500 transition-all hover:scale-105 active:scale-95 px-8 py-3.5 rounded-full text-white font-semibold text-lg shadow-lg shadow-blue-600/30">
              Acquista ora
            </a>
            <a href="#specs" className="border border-white/20 hover:border-white/40 transition-all px-8 py-3.5 rounded-full text-white font-semibold text-lg">
              Scopri di più
            </a>
          </div>
        </div>

        {/* MacBook illustration */}
        <div className="relative z-10 mt-20 w-full max-w-3xl mx-auto">
          <MacBookIllustration />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 animate-bounce">
          <span className="text-xs tracking-widest uppercase">Scorri</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Chip section */}
      <section className="py-32 px-6 bg-gradient-to-b from-gray-950 to-black">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-4">Chip Apple M4 Pro</p>
          <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            La mente dietro la magia.
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-20">
            Con la CPU a 14 core e la GPU a 20 core, M4 Pro è progettato per le sfide più impegnative che puoi immaginare.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { value: '14', label: 'Core CPU', desc: 'Fino a 3× più veloce dei Mac basati su Intel', color: 'from-blue-500 to-cyan-400' },
              { value: '20', label: 'Core GPU', desc: 'Rendering professionale in tempo reale', color: 'from-purple-500 to-pink-400' },
              { value: '48', label: 'GB di RAM', desc: 'Unificata per CPU, GPU e Neural Engine', color: 'from-orange-500 to-yellow-400' },
            ].map(stat => (
              <div key={stat.label} className="bg-white/5 border border-white/10 rounded-3xl p-8 text-left hover:bg-white/8 transition-colors">
                <div className={`text-6xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.value}
                </div>
                <div className="text-white font-bold text-xl mb-3">{stat.label}</div>
                <div className="text-gray-400 text-sm leading-relaxed">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32 px-6 bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-4">Caratteristiche</p>
            <h2 className="text-5xl md:text-6xl font-black tracking-tight bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
              Progettato per ogni ambizione.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: <DisplayIcon />,
                title: 'Display Liquid Retina XDR',
                desc: 'Un display da 16" con luminosità di picco di 1600 nit, gamma cromatica P3 e ProMotion fino a 120Hz.',
                tag: '16"',
              },
              {
                icon: <BatteryIcon />,
                title: 'Fino a 24 ore di autonomia',
                desc: 'Porta con te il potere di lavorare tutta la giornata — e anche oltre — senza mai cercare la presa.',
                tag: '24h',
              },
              {
                icon: <CameraIcon />,
                title: 'Camera Continuity',
                desc: 'Webcam da 12MP con Centro Stage che ti tiene sempre al centro dell\'inquadratura durante le videochiamate.',
                tag: '12MP',
              },
              {
                icon: <AudioIcon />,
                title: 'Audio spaziale a 6 altoparlanti',
                desc: 'Un sistema audio professionale con cancellazione attiva del rumore e audio spaziale Dolby Atmos.',
                tag: 'Dolby',
              },
            ].map(feat => (
              <div key={feat.title} className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/8 transition-all hover:-translate-y-1">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-400">
                    {feat.icon}
                  </div>
                  <span className="text-xs font-bold tracking-widest text-blue-400 border border-blue-400/30 px-3 py-1 rounded-full">
                    {feat.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs tabs */}
      <section id="specs" className="py-32 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-4">Specifiche tecniche</p>
            <h2 className="text-5xl font-black tracking-tight bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
              Ogni dettaglio conta.
            </h2>
          </div>

          {/* Tab selector */}
          <div className="flex justify-center gap-2 mb-12">
            {['14"', '16"'].map((size, i) => (
              <button
                key={size}
                onClick={() => setActiveSpec(i)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeSpec === i
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-gray-400 border border-white/10 hover:border-white/30'
                }`}
              >
                MacBook Pro {size}
              </button>
            ))}
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            {SPECS[activeSpec].map((row, i) => (
              <div key={row.label} className={`flex justify-between px-8 py-5 ${i < SPECS[activeSpec].length - 1 ? 'border-b border-white/10' : ''}`}>
                <span className="text-gray-400 text-sm">{row.label}</span>
                <span className="text-white text-sm font-medium text-right max-w-xs">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="buy" className="py-40 px-6 bg-gradient-to-b from-gray-950 to-black relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/15 blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-6xl md:text-7xl font-black tracking-tight mb-6">
            <span className="bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
              Pronto a cambiare
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              tutto?
            </span>
          </h2>
          <p className="text-gray-400 text-xl mb-12">
            A partire da <span className="text-white font-bold">€2.299</span> — disponibile ora.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-blue-600 hover:bg-blue-500 transition-all hover:scale-105 active:scale-95 px-10 py-4 rounded-full text-white font-bold text-lg shadow-2xl shadow-blue-600/30">
              Acquista MacBook Pro
            </button>
            <button className="border border-white/20 hover:border-white/40 transition-all px-10 py-4 rounded-full text-white font-bold text-lg">
              Confronta i modelli
            </button>
          </div>
          <p className="text-gray-600 text-sm mt-8">
            Spedizione gratuita · Reso gratuito entro 14 giorni · Finanziamento disponibile
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-12 px-6 text-center">
        <AppleLogo className="mx-auto mb-4 opacity-40" />
        <p className="text-gray-600 text-xs max-w-2xl mx-auto leading-relaxed">
          Copyright © 2025 Apple Inc. Tutti i diritti riservati. | Privacy | Condizioni d'uso | Mappa del sito
        </p>
        <p className="text-gray-700 text-xs mt-3">
          Questa è una landing page dimostrativa. I dati potrebbero non rispecchiare le specifiche ufficiali.
        </p>
      </footer>
    </div>
  )
}

// ─── Specs data ───────────────────────────────────────────────────────────────
const SPECS = [
  [
    { label: 'Display', value: 'Liquid Retina XDR 14,2" (3024×1964, 254 ppi)' },
    { label: 'Chip', value: 'Apple M4 Pro con CPU 12-core e GPU 20-core' },
    { label: 'Memoria unificata', value: '24GB, 32GB o 48GB' },
    { label: 'Archiviazione', value: 'SSD da 512GB, 1TB, 2TB o 4TB' },
    { label: 'Autonomia', value: 'Fino a 24 ore' },
    { label: 'Peso', value: '1,62 kg' },
    { label: 'Prezzo', value: 'A partire da €2.299' },
  ],
  [
    { label: 'Display', value: 'Liquid Retina XDR 16,2" (3456×2234, 254 ppi)' },
    { label: 'Chip', value: 'Apple M4 Pro con CPU 14-core e GPU 20-core' },
    { label: 'Memoria unificata', value: '24GB, 48GB o 128GB (M4 Max)' },
    { label: 'Archiviazione', value: 'SSD da 512GB fino a 8TB' },
    { label: 'Autonomia', value: 'Fino a 24 ore' },
    { label: 'Peso', value: '2,14 kg' },
    { label: 'Prezzo', value: 'A partire da €2.799' },
  ],
]

// ─── SVG icons ────────────────────────────────────────────────────────────────
function AppleLogo({ className = '' }) {
  return (
    <svg className={`w-6 h-6 fill-current ${className}`} viewBox="0 0 814 1000">
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 790.8 0 663.4 0 541.8c0-194.1 126.4-297 250.5-297 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z" />
    </svg>
  )
}

function DisplayIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25z" />
    </svg>
  )
}

function BatteryIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M3.75 18h15A2.25 2.25 0 0021 15.75v-6a2.25 2.25 0 00-2.25-2.25h-15A2.25 2.25 0 001.5 9.75v6A2.25 2.25 0 003.75 18z" />
    </svg>
  )
}

function CameraIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
    </svg>
  )
}

function AudioIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
    </svg>
  )
}

function MacBookIllustration() {
  return (
    <div className="relative">
      {/* Screen */}
      <div className="mx-auto bg-gradient-to-b from-gray-800 to-gray-900 rounded-t-2xl border border-white/20 border-b-0"
           style={{ width: '80%', paddingBottom: '52%', position: 'relative' }}>
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-gray-900 rounded-b-xl" />
        {/* Screen content */}
        <div className="absolute inset-3 rounded-xl overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-black flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl font-black text-white opacity-30">M4 Pro</div>
            <div className="mt-2 flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-1 bg-blue-400 rounded-full opacity-60"
                     style={{ height: `${[20, 35, 50, 35, 20][i]}px` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Base */}
      <div className="mx-auto bg-gradient-to-b from-gray-700 to-gray-800 rounded-b-sm border border-white/10 border-t-0 h-3"
           style={{ width: '80%' }} />
      {/* Bottom hinge shadow */}
      <div className="mx-auto mt-0 h-1 bg-black/40 blur-sm rounded-full" style={{ width: '85%' }} />
    </div>
  )
}
