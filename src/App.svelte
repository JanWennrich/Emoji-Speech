<script>
  import { onMount } from "svelte";
  import { buildEmojiGroups } from "./emoji.js";
  import { EmojiSpeechService } from "./speech.js";
  import EmojiGrid from "./components/EmojiGrid.svelte";
  import Hero from "./components/Hero.svelte";
  import SpeechControls from "./components/SpeechControls.svelte";

  const emojiGroups = buildEmojiGroups();
  const speech = new EmojiSpeechService();
  let languages = [];
  let selectedLanguage = "";
  let voices = [];
  let selectedVoiceIndex = "";
  let selectedEmoji = null;
  let controlsDisabled = true;
  let settingsOpen = false;

  function getSelectedVoice() {
    return voices[Number(selectedVoiceIndex)] ?? null;
  }

  async function handleLanguageChange(languageCode) {
    selectedLanguage = languageCode;
    selectedVoiceIndex = "";
    voices = [];
    selectedEmoji = null;

    if (!languageCode) {
      return;
    }

    const nextVoices = await speech.getVoices(languageCode);
    voices = nextVoices ?? [];
    selectedVoiceIndex = voices.length > 0 ? "0" : "";
  }

  function handleVoiceChange(voiceIndex) {
    selectedVoiceIndex = voiceIndex;
  }

  async function handleEmojiSelect(emoji) {
    selectedEmoji = emoji;

    const voice = getSelectedVoice();

    if (!voice) {
      return;
    }

    await speech.speak(emoji, voice);
  }

  onMount(async () => {
    const result = await speech.initialize();

    if (!result.ok) {
      controlsDisabled = true;
      return;
    }

    languages = result.languages;
    controlsDisabled = false;

    if (!languages.length) {
      return;
    }

    const defaultLanguage = result.browserLanguage || languages[0].code;
    await handleLanguageChange(defaultLanguage);
  });
</script>

<div class="page-shell">
  <div class="orb orb-left" aria-hidden="true"></div>
  <div class="orb orb-right" aria-hidden="true"></div>

  <main class="app">
    <Hero />
    <details class="settings-panel" bind:open={settingsOpen}>
      <summary class="settings-toggle">
        <span>Voice Settings</span>
        <span class="settings-hint">{settingsOpen ? "Hide" : "Show"}</span>
      </summary>
      <SpeechControls
        {languages}
        {selectedLanguage}
        {voices}
        {selectedVoiceIndex}
        disabled={controlsDisabled}
        onLanguageChange={handleLanguageChange}
        onVoiceChange={handleVoiceChange}
      />
    </details>
    <EmojiGrid
      {emojiGroups}
      {selectedEmoji}
      onSelectEmoji={handleEmojiSelect}
    />
  </main>
  <footer class="app-footer">
    <p>
      Made with ❤️ by
      <a href="https://janwennrich.github.io/" target="_blank">Jan W.</a>
    </p>
  </footer>
</div>
