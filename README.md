# 🇬🇧 Agente per Imparare l'Inglese

Un agente interattivo basato su Claude AI che ti aiuta a imparare l'inglese, pensato appositamente per gli italiani.

## Funzionalità

| Modalità | Comando | Descrizione |
|----------|---------|-------------|
| 📚 Vocabolario | `vocabolario` | Impara 5 nuove parole con traduzione e trucchi mnemonici |
| 📖 Grammatica | `grammatica` | Regole grammaticali spiegate con confronti italiani |
| 💬 Conversazione | `conversazione` | Pratica di conversazione libera con correzioni gentili |
| ✏️ Esercizi | `esercizi` | Esercizi interattivi (fill-in-the-blank, traduzioni, dialoghi) |
| 🔍 Correzione | `correggi` | Scrivi un testo e ricevi una correzione dettagliata |

## Installazione

### 1. Clona il repository

```bash
git clone <url-repo>
cd Andrea2345
```

### 2. Installa le dipendenze

```bash
pip install -r requirements.txt
```

### 3. Configura la chiave API di Anthropic

Ottieni la tua chiave su [console.anthropic.com](https://console.anthropic.com) e imposta la variabile d'ambiente:

```bash
export ANTHROPIC_API_KEY="la-tua-chiave-api"
```

### 4. Avvia l'agente

```bash
python agent.py
```

## Esempio di utilizzo

```
✏️  Tu: vocabolario

🤖  📘 Vocabolario: Oggi impariamo 5 parole utili!

1. 🌟 ACHIEVE /əˈtʃiːv/ — "raggiungere, ottenere"
   Esempio: "I achieved my goal." (Ho raggiunto il mio obiettivo.)
   Trucco: pensa a "a chief" (un capo) che raggiunge i suoi obiettivi!
   ...
```

```
✏️  Tu: correggi

🤖  ✏️ Correzione: Scrivi pure il tuo testo in inglese e lo correggo!
    Può essere qualsiasi cosa: un'email, una storia, una descrizione...

✏️  Tu: Yesterday I go to the park with my friends and we play football.

🤖  🔍 Correzione dettagliata:

    ❌ "I go" → ✅ "I went"
       Motivo: Al passato usiamo il "past simple". "Go" è un verbo irregolare → went.

    ❌ "we play" → ✅ "we played"
       Motivo: Anche "play" deve essere al passato. Essendo regolare, aggiungiamo -ed.

    ✅ Frase corretta: "Yesterday I went to the park with my friends and we played football."

    📊 Punteggio: 8/10 — Ottimo! Solo i tempi verbali da rivedere.
```

## Comandi disponibili

| Comando | Azione |
|---------|--------|
| `vocabolario` | Modalità vocabolario |
| `grammatica` | Modalità grammatica |
| `conversazione` | Modalità conversazione |
| `esercizi` | Modalità esercizi |
| `correggi` | Modalità correzione |
| `livello` | Cambia livello (principiante/intermedio/avanzato) |
| `aiuto` | Mostra l'elenco dei comandi |
| `quit` / `esci` | Esci dal programma |

## Requisiti

- Python 3.8+
- Chiave API Anthropic (claude-opus-4-6)
