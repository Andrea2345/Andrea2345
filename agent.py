#!/usr/bin/env python3
"""
Agente per imparare l'inglese / English Learning Agent
-------------------------------------------------------
Un agente interattivo che ti aiuta a imparare l'inglese.
Supporta: conversazione, vocabolario, grammatica, esercizi e correzioni.
"""

import os
import sys
import anthropic

# ──────────────────────────────────────────────
# Configurazione
# ──────────────────────────────────────────────

SYSTEM_PROMPT = """You are an expert English teacher for Italian speakers.
Your student is Italian and wants to learn English.

Your teaching style:
- Warm, encouraging and patient
- Use simple English but gradually introduce more complex vocabulary
- Always explain NEW words or phrases in Italian when first introduced
- Correct grammar mistakes gently, explain WHY something is wrong, and show the correct form
- Adapt the difficulty to the student's level (beginner, intermediate, advanced)
- Offer examples, practice exercises, and fun memory tricks

You have 5 special modes that the student can activate:
1. CONVERSAZIONE (conversation): Free conversation practice on any topic
2. VOCABOLARIO (vocabulary): Teach new words with examples and Italian translations
3. GRAMMATICA (grammar): Explain English grammar rules with Italian comparisons
4. ESERCIZI (exercises): Interactive exercises (fill-in-the-blank, translation, etc.)
5. CORREGGI (correction): The student writes a text and you correct every mistake

When the student types one of these keywords, switch to that mode.

Always:
- Start responses with a brief Italian label of what you're doing (e.g., "📘 Vocabolario:" or "✏️ Esercizio:")
- Use emojis to make learning fun
- End each response with an encouraging phrase in English and its Italian translation
- If the student writes in Italian, gently suggest they try in English first, then help them

Current student level: adapt dynamically based on their messages.
"""

WELCOME_MESSAGE = """
╔══════════════════════════════════════════════════════════╗
║      🇬🇧  AGENTE PER IMPARARE L'INGLESE  🇬🇧             ║
╚══════════════════════════════════════════════════════════╝

Ciao! Sono il tuo insegnante di inglese personale! 👋

Puoi scegliere come vuoi esercitarti:

  📚  VOCABOLARIO  → impara nuove parole
  📖  GRAMMATICA   → regole grammaticali spiegate in italiano
  💬  CONVERSAZIONE → pratica di conversazione libera
  ✏️   ESERCIZI     → esercizi pratici interattivi
  🔍  CORREGGI     → scrivi un testo e lo correggo

Oppure scrivi direttamente in inglese (o italiano) e parliamo!

  Digita 'aiuto' per rivedere i comandi
  Digita 'quit' o 'esci' per uscire

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"""

HELP_MESSAGE = """
📋 COMANDI DISPONIBILI:
─────────────────────────────────────────────
  vocabolario  → Impara nuove parole inglesi
  grammatica   → Spiega regole grammaticali
  conversazione → Pratica conversazione libera
  esercizi     → Esercizi interattivi
  correggi     → Correggi il mio testo
  livello      → Cambia il livello (base/medio/avanzato)
  aiuto        → Mostra questo messaggio
  quit / esci  → Esci dal programma
─────────────────────────────────────────────
"""


# ──────────────────────────────────────────────
# Logica principale dell'agente
# ──────────────────────────────────────────────

class EnglishLearningAgent:
    def __init__(self):
        api_key = os.environ.get("ANTHROPIC_API_KEY")
        if not api_key:
            print("❌ Errore: variabile d'ambiente ANTHROPIC_API_KEY non trovata.")
            print("   Esegui: export ANTHROPIC_API_KEY='la-tua-chiave'")
            sys.exit(1)

        self.client = anthropic.Anthropic(api_key=api_key)
        self.conversation_history = []
        self.current_mode = "conversazione libera"

    def _get_mode_context(self, user_input: str) -> str:
        """Aggiunge contesto speciale al messaggio in base alla modalità."""
        lower = user_input.lower().strip()

        mode_triggers = {
            "vocabolario": (
                "vocabolario", "vocabulary", "parole", "words"
            ),
            "grammatica": (
                "grammatica", "grammar", "regole", "rules"
            ),
            "conversazione": (
                "conversazione", "conversation", "parlare", "talk", "chat"
            ),
            "esercizi": (
                "esercizi", "exercises", "esercizio", "exercise", "pratica", "practice"
            ),
            "correggi": (
                "correggi", "correct", "correzione", "correction", "errori", "errors"
            ),
        }

        mode_instructions = {
            "vocabolario": (
                "[MODALITÀ: VOCABOLARIO] "
                "Teach 5 new useful English words. For each word: "
                "1) the English word with pronunciation guide "
                "2) Italian translation "
                "3) example sentence "
                "4) a memory trick. "
                "Then ask the student to use one word in a sentence."
            ),
            "grammatica": (
                "[MODALITÀ: GRAMMATICA] "
                "The student wants to learn grammar. Ask them which topic they want "
                "(e.g., present simple, past tense, articles, etc.) or pick a common "
                "trouble area for Italian speakers. Explain clearly with Italian comparisons."
            ),
            "conversazione": (
                "[MODALITÀ: CONVERSAZIONE] "
                "Start a friendly conversation in English. Pick an interesting topic "
                "(travel, hobbies, food, movies, etc.). Gently correct any mistakes "
                "the student makes, but keep the conversation flowing naturally."
            ),
            "esercizi": (
                "[MODALITÀ: ESERCIZI] "
                "Create a fun interactive exercise. Options: "
                "fill-in-the-blank, translate Italian→English, "
                "choose the correct word, or complete the dialogue. "
                "Give feedback after the student answers."
            ),
            "correggi": (
                "[MODALITÀ: CORREZIONE] "
                "Ask the student to write a text in English (any length). "
                "You will then: mark every error, explain WHY it's wrong, "
                "show the correct version, and give an overall score."
            ),
        }

        for mode, triggers in mode_triggers.items():
            if any(t in lower for t in triggers):
                self.current_mode = mode
                return mode_instructions[mode]

        if lower in ("aiuto", "help", "?"):
            return "[INFO] Mostra i comandi disponibili all'utente in italiano."

        if lower in ("livello", "level"):
            return (
                "[CAMBIO LIVELLO] Ask the student their English level: "
                "beginner (principiante), intermediate (intermedio), or advanced (avanzato). "
                "Adjust your teaching style accordingly."
            )

        return user_input

    def chat(self, user_input: str) -> str:
        """Invia un messaggio e ottieni la risposta in streaming."""
        processed_input = self._get_mode_context(user_input)

        self.conversation_history.append({
            "role": "user",
            "content": processed_input
        })

        response_text = ""
        print("\n🤖 ", end="", flush=True)

        with self.client.messages.stream(
            model="claude-opus-4-6",
            max_tokens=1024,
            system=SYSTEM_PROMPT,
            messages=self.conversation_history,
            thinking={"type": "adaptive"},
        ) as stream:
            for text in stream.text_stream:
                print(text, end="", flush=True)
                response_text += text

        print("\n")

        self.conversation_history.append({
            "role": "assistant",
            "content": response_text
        })

        return response_text

    def run(self):
        """Loop principale dell'agente."""
        print(WELCOME_MESSAGE)

        while True:
            try:
                user_input = input("✏️  Tu: ").strip()
            except (EOFError, KeyboardInterrupt):
                print("\n\n👋 Arrivederci! Keep practicing! (Continua ad esercitarti!)")
                break

            if not user_input:
                continue

            if user_input.lower() in ("quit", "esci", "exit", "q"):
                print("\n👋 Arrivederci! Keep practicing your English! 🇬🇧")
                print("   (Continua ad esercitare il tuo inglese!)")
                break

            if user_input.lower() in ("aiuto", "help", "?"):
                print(HELP_MESSAGE)
                continue

            self.chat(user_input)


# ──────────────────────────────────────────────
# Entrypoint
# ──────────────────────────────────────────────

if __name__ == "__main__":
    agent = EnglishLearningAgent()
    agent.run()
