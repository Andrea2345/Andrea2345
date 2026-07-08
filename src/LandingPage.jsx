const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1']

const FEATURES = [
  {
    icon: '🎙️',
    title: 'Conversazione vocale',
    text: 'Parla a voce alta in inglese ed ECHO ti ascolta, ti risponde e ti corregge in tempo reale.',
  },
  {
    icon: '📚',
    title: 'Vocabolario su misura',
    text: 'Nuove parole ogni giorno, con traduzione e trucchi mnemonici pensati per italiani.',
  },
  {
    icon: '📖',
    title: 'Grammatica spiegata bene',
    text: 'Regole grammaticali confrontate con l’italiano, così capisci davvero le differenze.',
  },
  {
    icon: '✏️',
    title: 'Correzioni gentili',
    text: 'Scrivi o parla: ricevi una correzione dettagliata, mai giudicante, con un punteggio finale.',
  },
]

export default function LandingPage({ onStart }) {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">

      {/* ── Header ── */}
      <header className="sticky top-0 z-20 bg-gray-900/90 backdrop-blur-md border-b border-gray-800/60">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z
                     m12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
              </svg>
            </div>
            <div className="leading-none">
              <p className="text-lg font-black tracking-[0.25em] bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                ECHO
              </p>
              <p className="text-[10px] text-gray-500 tracking-widest mt-0.5">ENGLISH TUTOR</p>
            </div>
          </div>

          <button
            onClick={onStart}
            className="px-4 py-2 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-semibold shadow-lg shadow-blue-500/25 hover:scale-105 active:scale-95 transition-transform"
          >
            Inizia ora
          </button>
        </div>
      </header>

      {/* ── Hero ── */}
      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-4 pt-16 pb-14 text-center">
          <p className="inline-block text-xs font-bold tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1 mb-6">
            AI-POWERED · PENSATO PER ITALIANI
          </p>
          <h1 className="text-4xl sm:text-5xl font-black leading-tight mb-5">
            Impara l'inglese <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">parlando</span>,
            <br className="hidden sm:block" /> non studiando a memoria.
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            ECHO è un tutor vocale basato su Claude AI che ti ascolta, ti risponde e ti corregge
            in tempo reale — con spiegazioni pensate apposta per chi parla italiano.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-10">
            <button
              onClick={onStart}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-base font-bold shadow-xl shadow-blue-500/30 hover:scale-105 active:scale-95 transition-transform"
            >
              🎤 Inizia a parlare gratis
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500 mr-1">Livelli disponibili:</span>
            {LEVELS.map(l => (
              <span key={l} className="px-2.5 py-1 rounded-lg text-xs font-bold bg-gray-800/60 text-gray-300">
                {l}
              </span>
            ))}
          </div>
        </section>

        {/* ── Features ── */}
        <section className="max-w-5xl mx-auto px-4 pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FEATURES.map(f => (
              <div
                key={f.title}
                className="rounded-2xl border border-gray-800/60 bg-gray-900/60 p-5 flex gap-4 items-start"
              >
                <span className="text-2xl leading-none shrink-0">{f.icon}</span>
                <div>
                  <h3 className="font-bold text-sm mb-1">{f.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="max-w-5xl mx-auto px-4 pb-20 text-center">
          <div className="rounded-3xl border border-gray-800/60 bg-gray-900/60 px-6 py-10">
            <h2 className="text-2xl font-black mb-3">Pronto a fare la tua prima conversazione?</h2>
            <p className="text-gray-400 mb-6">Bastano un microfono e un minuto per iniziare.</p>
            <button
              onClick={onStart}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-base font-bold shadow-xl shadow-blue-500/30 hover:scale-105 active:scale-95 transition-transform"
            >
              🎤 Inizia a parlare gratis
            </button>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-800/60 py-6 text-center text-xs text-gray-600">
        ECHO — English Tutor · Powered by Claude AI
      </footer>
    </div>
  )
}
