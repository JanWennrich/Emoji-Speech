import { WebSpeechEngine, WebSpeechVoiceManager } from "@readium/speech";
import { orderLanguageOptions } from "./languages.js";

export function formatVoiceLabel(voice) {
  let name = voice.label || voice.name;
  let language = voice.language;

  return `${name} (${language})`;
}

export class EmojiSpeechService {
  constructor() {
    this.engine = null;
    this.voiceManager = null;
  }

  static isSupported() {
    return "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  }

  async initialize() {
    if (!EmojiSpeechService.isSupported()) {
      return { ok: false, reason: "unsupported" };
    }

    this.engine = new WebSpeechEngine();
    const initialized = await this.engine.initialize();

    if (!initialized) {
      return { ok: false, reason: "initialization" };
    }

    this.voiceManager = await WebSpeechVoiceManager.initialize();

    const availableLanguages = this.voiceManager.getLanguages(navigator.language);
    const { options, browserLanguage } = orderLanguageOptions(availableLanguages);

    return {
      ok: true,
      languages: options,
      browserLanguage
    };
  }

  async getVoices(languageCode) {
    if (!this.voiceManager) {
      return null;
    }

    const matchingVoices = this.voiceManager.getVoices({
      languages: languageCode
    });

    return this.voiceManager.sortVoicesByLanguages([languageCode], matchingVoices);
  }

  async speak(emoji, voice) {
    if (!this.engine) {
      return { ok: false, reason: "initializing" };
    }

    if (!voice) {
      return { ok: false, reason: "no-voice" };
    }

    await this.engine.setVoice(voice);
    this.engine.loadUtterances([
      {
        text: emoji,
        language: voice.language
      }
    ]);
    this.engine.speak();

    return { ok: true };
  }
}
