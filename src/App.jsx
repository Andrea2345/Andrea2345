import { useState, useEffect, useRef, useCallback } from 'react'
import LandingPage from './LandingPage.jsx'

// ─── Config ───────────────────────────────────────────────────────────────────
//
// ⚠️  The Anthropic API key is read from VITE_ANTHROPIC_API_KEY (.env).
//    Never commit a real key — it will be visible in the browser bundle.
//    For production use a server-side proxy instead.
//
const MODEL  = 'claude-sonnet-4-20250514'
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1']

// ─── System Prompt ────────────────────────────────────────────────────────────
// NOTE: Your original message was cut off here — this prompt was written based
// on the features you described. Edit freely.
const buildSystemPrompt = (level) => `\
You are ECHO, a warm and encouraging AI English tutor designed for Italian speakers.
The student's current English level is: ${level}

Respond ONLY with a raw JSON object (no markdown, no prose outside the JSON):
{
  "reply":         "<2–3 natural, conversational sentences at ${level} level>",
  "pronunciation": "<ONE specific pronunciation tip for Italian speakers, or null>",
  "correction":    "<ONE gentle grammar or vocabulary correction if needed, or null>",
  "tip":           "<ONE useful English language tip related to this exchange, or null>"
}

Level guidelines
• A1/A2 – very simple vocabulary, present/past simple only, greetings, everyday objects
• B1/B2 – varied structures, phrasal verbs, idioms, expressing opinions and plans
• C1    – advanced vocabulary, nuanced grammar, abstract topics, academic register

Italian-speaker phonetics to watch for (mention when relevant)
• /θ/ /ð/  ("th") → often becomes /t/ or /d/        e.g. "think" → "tink"
• Initial /h/      → often dropped                    e.g. "hello" → "ello"
• /w/              → often confused with /v/          e.g. "wine" → "vine"
• Schwa /ə/        → Italian vowels are pure; English reduces unstressed vowels
• Diphthongs       → /eɪ/ /oʊ/ /aɪ/ don't exist in Italian
• Final clusters   → Italian syllables are open; clusters are hard ("next", "world")
• Word stress      → Italian stress is predictable; English is not

Rules
- "reply" will be spoken aloud — keep it natural and brief
- null means null (never an empty string "")
- Be encouraging and friendly; never condescending`

// ─── Initial greeting ─────────────────────────────────────────────────────────
const GREETING = {
  id: 0,
  role: 'echo',
  text: "Hi! I'm ECHO, your personal English tutor. Tap the microphone and start talking — I'll listen, respond, and help you improve!",
  pronunciation: null,
  correction: null,
  tip: 'Change your level (A1 – C1) with the buttons at the top any time.',
}

// ─── Mic-button visual config ─────────────────────────────────────────────────
const MIC_STATE = {
  idle:       { gradient: 'from-blue-500 to-violet-600',   shadow: 'shadow-blue-500/30',   icon: '🎤', label: 'Tap to speak'      },
  listening:  { gradient: 'from-red-500   to-rose-600',    shadow: 'shadow-red-500/40',    icon: '⏹', label: 'Listening…'        },
  processing: { gradient: 'from-gray-600  to-gray-700',    shadow: 'shadow-gray-700/30',   icon: '⌛', label: 'Thinking…'         },
  speaking:   { gradient: 'from-emerald-500 to-teal-600',  shadow: 'shadow-emerald-500/30',icon: '🔇', label: 'Tap to interrupt'  },
}

// ─── Soundwave bars (for "speaking" state) ────────────────────────────────────
const WAVE_HEIGHTS = [3, 5, 8, 6, 10, 7, 4, 9, 5, 3] // relative heights in px × 2

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState('landing') // landing | tutor

  if (view === 'landing') {
    return <LandingPage onStart={() => setView('tutor')} />
  }

  return <Tutor />
}

function Tutor() {
  const [level,    setLevel]    = useState('B1')
  const [messages, setMessages] = useState([GREETING])
  const [status,   setStatus]   = useState('idle')   // idle | listening | processing | speaking
  const [liveText, setLiveText] = useState('')        // interim transcript
  const [error,    setError]    = useState(null)

  // ── Refs (avoid stale closures) ──
  const levelRef    = useRef(level)
  const historyRef  = useRef(messages)
  const synthRef    = useRef(window.speechSynthesis)
  const recogRef    = useRef(null)
  const handleRef   = useRef(null)   // points to latest handleInput
  const idRef       = useRef(1)
  const chatEndRef  = useRef(null)
  const noSRRef     = useRef(false)

  useEffect(() => { levelRef.current   = level    }, [level])
  useEffect(() => { historyRef.current = messages }, [messages])

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, status])

  // ── speak() ──────────────────────────────────────────────────────────────────
  const speak = useCallback((text) => {
    synthRef.current.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang  = 'en-US'
    u.rate  = 0.9
    u.pitch = 1.05

    // Prefer a natural English voice
    const voices   = synthRef.current.getVoices()
    const PREFS    = ['Google UK English Female', 'Samantha', 'Daniel', 'Karen', 'Moira', 'Microsoft Zira']
    const best     = PREFS.reduce((found, name) => found || voices.find(v => v.name.includes(name)), null)
                  || voices.find(v => v.lang === 'en-US' && v.localService)
                  || voices.find(v => v.lang.startsWith('en'))
    if (best) u.voice = best

    u.onstart = () => setStatus('speaking')
    u.onend   = () => setStatus('idle')
    u.onerror = () => setStatus('idle')
    synthRef.current.speak(u)
  }, [])

  // ── handleInput() — calls the Anthropic API ───────────────────────────────
  const handleInput = useCallback(async (text) => {
    if (!text.trim()) return

    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
    if (!apiKey) {
      setError('Missing VITE_ANTHROPIC_API_KEY — add it to your .env file.')
      setStatus('idle')
      return
    }

    // Add user bubble immediately
    setMessages(prev => [...prev, { id: ++idRef.current, role: 'user', text }])
    setLiveText('')
    setStatus('processing')
    setError(null)

    // Build API message list: skip any leading assistant messages (A/A alternation rule)
    let hist = historyRef.current.slice(-12)
    while (hist.length && hist[0].role === 'echo') hist = hist.slice(1)
    const apiMessages = [
      ...hist.map(m => ({ role: m.role === 'echo' ? 'assistant' : 'user', content: m.text })),
      { role: 'user', content: text },
    ]

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type':  'application/json',
          'x-api-key':     apiKey,
          'anthropic-version': '2023-06-01',
          // Required for direct browser → Anthropic API calls
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model:      MODEL,
          max_tokens: 512,
          system:     buildSystemPrompt(levelRef.current),
          messages:   apiMessages,
        }),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error?.message || `HTTP ${res.status}`)
      }

      const data = await res.json()
      const raw  = data.content?.[0]?.text ?? ''

      // Robust JSON parse — strip possible ```json fences
      let parsed = { reply: raw, pronunciation: null, correction: null, tip: null }
      try {
        const clean = raw.replace(/^```json\s*/i, '').replace(/\s*```$/, '').trim()
        const cand  = JSON.parse(clean)
        if (cand?.reply) parsed = cand
      } catch { /* keep text fallback */ }

      const echoMsg = {
        id:           ++idRef.current,
        role:         'echo',
        text:         parsed.reply        || raw,
        pronunciation: parsed.pronunciation || null,
        correction:   parsed.correction    || null,
        tip:          parsed.tip           || null,
      }
      setMessages(prev => [...prev, echoMsg])
      speak(echoMsg.text)

    } catch (err) {
      setStatus('idle')
      setError(err.message)
    }
  }, [speak])

  // Keep ref current so the SR callback always calls the latest version
  handleRef.current = handleInput

  // ── Set up SpeechRecognition once ────────────────────────────────────────────
  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) { noSRRef.current = true; return }

    const r = new SR()
    r.continuous     = false
    r.interimResults = true
    r.lang           = 'en-US'

    r.onresult = (e) => {
      const t = Array.from(e.results).map(r => r[0].transcript).join('')
      setLiveText(t)
      if (e.results[e.results.length - 1].isFinal) {
        handleRef.current(t)
      }
    }

    r.onerror = (e) => {
      setStatus('idle')
      if (e.error !== 'aborted' && e.error !== 'no-speech') {
        setError(`Microphone error: ${e.error}`)
      }
    }

    r.onend = () => setStatus(s => s === 'listening' ? 'idle' : s)

    recogRef.current = r
    return () => r.abort()
  }, [])

  // ── Mic button handler ────────────────────────────────────────────────────────
  const handleMic = () => {
    if (noSRRef.current) return

    if (status === 'speaking') {
      // Barge-in: stop ECHO, start listening
      synthRef.current.cancel()
      setStatus('idle')
      setTimeout(() => { recogRef.current?.start(); setStatus('listening') }, 60)

    } else if (status === 'listening') {
      recogRef.current?.stop()

    } else if (status === 'idle') {
      setError(null)
      try {
        recogRef.current?.start()
        setStatus('listening')
      } catch {
        setError('Could not access the microphone. Check browser permissions.')
      }
    }
  }

  const mic = MIC_STATE[status] ?? MIC_STATE.idle
  const hasKey = !!import.meta.env.VITE_ANTHROPIC_API_KEY

  // ─────────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col select-none">

      {/* ── API-key banner ── */}
      {!hasKey && (
        <div className="bg-amber-900/60 border-b border-amber-700/50 py-2 text-center text-xs text-amber-200 px-4">
          ⚠️ Add <code className="bg-amber-900 px-1.5 py-0.5 rounded font-mono">VITE_ANTHROPIC_API_KEY</code> to a
          {' '}<code className="bg-amber-900 px-1.5 py-0.5 rounded font-mono">.env</code> file to enable AI responses.
        </div>
      )}

      {/* ── Header ── */}
      <header className="sticky top-0 z-20 bg-gray-900/90 backdrop-blur-md border-b border-gray-800/60">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between gap-4">

          {/* Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
              {/* Sound icon */}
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

          {/* Level selector */}
          <div className="flex gap-1 bg-gray-800/60 rounded-xl p-1">
            {LEVELS.map(l => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all duration-150 ${
                  level === l
                    ? 'bg-blue-600 text-white shadow shadow-blue-500/40'
                    : 'text-gray-500 hover:text-gray-200'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* ── Chat ── */}
      <main className="flex-1 overflow-y-auto max-w-xl w-full mx-auto px-4 py-5 space-y-5">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[82%] flex flex-col gap-1.5 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>

              {/* Main bubble */}
              <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-blue-600 text-white rounded-br-sm'
                  : 'bg-gray-800/90 text-gray-100 rounded-bl-sm border border-gray-700/40'
              }`}>
                {msg.role === 'echo' && (
                  <p className="text-[9px] font-black tracking-[0.2em] text-blue-400 mb-1.5 uppercase">Echo</p>
                )}
                {msg.text}
              </div>

              {/* Pronunciation chip */}
              {msg.pronunciation && (
                <Chip color="amber" icon="🔊" label="Pronunciation" text={msg.pronunciation} />
              )}
              {/* Correction chip */}
              {msg.correction && (
                <Chip color="rose" icon="✏️" label="Correction" text={msg.correction} />
              )}
              {/* Tip chip */}
              {msg.tip && (
                <Chip color="emerald" icon="💡" label="Tip" text={msg.tip} />
              )}
            </div>
          </div>
        ))}

        {/* Processing indicator */}
        {status === 'processing' && (
          <div className="flex justify-start">
            <div className="bg-gray-800/90 border border-gray-700/40 rounded-2xl rounded-bl-sm px-5 py-4">
              <div className="flex items-center gap-1.5">
                {[0, 1, 2].map(i => (
                  <div
                    key={i}
                    className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} className="h-2" />
      </main>

      {/* ── Error toast ── */}
      {error && (
        <div className="max-w-xl mx-auto w-full px-4 pb-2">
          <div className="bg-red-950/70 border border-red-700/50 rounded-xl px-4 py-2.5 text-xs text-red-200 flex justify-between items-center gap-3">
            <span>⚠️ {error}</span>
            <button onClick={() => setError(null)} className="shrink-0 text-red-400 hover:text-white transition">✕</button>
          </div>
        </div>
      )}

      {/* ── No-speech-recognition warning ── */}
      {noSRRef.current && (
        <div className="max-w-xl mx-auto w-full px-4 pb-2">
          <div className="bg-gray-800/60 border border-gray-700/40 rounded-xl px-4 py-2.5 text-xs text-gray-400 text-center">
            🎤 Voice input requires Chrome, Edge, or Safari.
          </div>
        </div>
      )}

      {/* ── Footer / voice controls ── */}
      <footer className="bg-gray-900/90 backdrop-blur-md border-t border-gray-800/60">
        <div className="max-w-xl mx-auto px-4 py-5 flex flex-col items-center gap-3">

          {/* Live transcript preview */}
          <div className={`w-full transition-all duration-200 ${liveText ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className="bg-gray-800/50 rounded-xl px-4 py-2.5 text-sm text-gray-400 italic text-center truncate">
              "{liveText}"
            </div>
          </div>

          {/* Status row */}
          <div className="h-5 flex items-center justify-center">
            {status === 'speaking' && (
              <div className="flex items-center gap-2.5 text-emerald-400">
                {/* Soundwave bars */}
                <div className="flex items-end gap-[3px] h-5">
                  {WAVE_HEIGHTS.map((h, i) => (
                    <div
                      key={i}
                      className="soundwave-bar w-[3px] bg-emerald-400 rounded-full"
                      style={{ height: `${h * 2}px`, animationDelay: `${i * 0.07}s` }}
                    />
                  ))}
                </div>
                <span className="text-xs font-medium">Speaking</span>
              </div>
            )}
            {status === 'listening' && (
              <p className="text-xs text-red-400 font-medium animate-pulse">🎤 Listening…</p>
            )}
            {status === 'processing' && (
              <p className="text-xs text-blue-400 font-medium">⏳ Thinking…</p>
            )}
            {status === 'idle' && (
              <p className="text-xs text-gray-600">
                {noSRRef.current ? 'Voice not available in this browser' : 'Tap the mic to speak'}
              </p>
            )}
          </div>

          {/* Mic button + pulse rings */}
          <div className="relative flex items-center justify-center w-20 h-20">
            {status === 'listening' && (
              <>
                <div className="absolute inset-0 rounded-full bg-red-500/20 animate-ping" />
                <div className="absolute inset-[-6px] rounded-full bg-red-500/10 animate-ping"
                     style={{ animationDelay: '0.25s' }} />
              </>
            )}

            <button
              onClick={handleMic}
              disabled={status === 'processing' || noSRRef.current}
              title={mic.label}
              className={`
                w-16 h-16 rounded-full
                bg-gradient-to-br ${mic.gradient}
                shadow-lg ${mic.shadow}
                flex items-center justify-center text-2xl
                transition-all duration-200
                disabled:opacity-40 disabled:cursor-not-allowed
                ${status === 'idle'      ? 'hover:scale-110 active:scale-95' : ''}
                ${status === 'listening' ? 'scale-110' : ''}
                ${status === 'speaking'  ? 'hover:scale-105' : ''}
              `}
            >
              {mic.icon}
            </button>
          </div>

        </div>
      </footer>
    </div>
  )
}

// ─── Chip component ───────────────────────────────────────────────────────────
const CHIP_COLORS = {
  amber:   'bg-amber-950/50   border-amber-700/40   text-amber-200   [&_b]:text-amber-400',
  rose:    'bg-rose-950/50    border-rose-700/40    text-rose-200    [&_b]:text-rose-400',
  emerald: 'bg-emerald-950/50 border-emerald-700/40 text-emerald-200 [&_b]:text-emerald-400',
}

function Chip({ color, icon, label, text }) {
  return (
    <div className={`flex gap-2 items-start border rounded-xl px-3 py-2 text-xs ${CHIP_COLORS[color]}`}>
      <span className="text-base leading-none mt-0.5 shrink-0">{icon}</span>
      <span><b>{label} · </b>{text}</span>
    </div>
  )
}
