# Emoji Speech

A small client-side Svelte app that speaks emoji using the browser's speech
stack.

The UI lets you:

- browse emoji by category
- choose a language
- choose a voice for that language
- tap an emoji and have it spoken aloud

Speech is handled through [`@readium/speech`](https://www.npmjs.com/package/@readium/speech),
which builds on top of the Web Speech API and provides better voice selection
than using `speechSynthesis` directly.

## Tech Stack

- Svelte 5
- Vite
- `vite-plugin-pwa`
- `@readium/speech`
- Browser Web Speech / Speech Synthesis support

## Requirements

- Node.js
- A browser with speech synthesis support

This project is entirely client-side. No backend is required.

## Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Offline Support

Production builds generate a service worker and web app manifest through
`vite-plugin-pwa`. After the app has been loaded once, the generated Vite assets
are cached and can be served offline.

Speech still depends on the browser and operating system speech synthesis stack.
Offline pronunciation may vary by browser and by the voices installed locally.

## How It Works

1. `@readium/speech` initializes a `WebSpeechEngine` and a
   `WebSpeechVoiceManager`.
2. Available languages are read from `WebSpeechVoiceManager.getLanguages(...)`.
3. The browser language is moved to the top of the language list, English is
   placed second when applicable, and the rest are sorted alphabetically.
4. When a language is selected, matching voices are loaded and sorted.
5. When an emoji is selected, the app sends the emoji character itself to the
   speech engine.

## Project Structure

```text
src/
  App.svelte                  Main app shell and state wiring
  components/
    EmojiGrid.svelte          Category tabs and emoji grid
    Hero.svelte               Header section
    SpeechControls.svelte     Language and voice controls
  emoji.js                    Emoji group preparation
  emojis.json                 Emoji dataset grouped by category
  languages.js                Browser-language-first ordering
  main.js                     Svelte mount entrypoint
  speech.js                   Readium speech integration
styles.css                    Global app styling
index.html                    Vite HTML entrypoint
public/                       PWA icons and static assets
```

## Notes

- Voice availability depends on the browser and operating system.
- Some languages may appear in the selector even if no compatible local/browser
  voice is currently available.
- Actual pronunciation quality varies by installed voice.

## Verification

The project should build successfully with:

```bash
npm run build
```
