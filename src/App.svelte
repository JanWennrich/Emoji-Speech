<script>
  import { onMount } from "svelte";
  import { buildEmojiGroups } from "./emoji.js";
  import { EmojiSpeechService, formatVoiceLabel } from "./speech.js";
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
  let selectedVoice = null;

  function getSelectedVoice() {
    return selectedVoice;
  }

  $: selectedVoice = voices[Number(selectedVoiceIndex)] ?? null;
  $: selectedLanguageLabel =
    languages.find((language) => language.code === selectedLanguage)?.label ??
    "Choose language";
  $: selectedVoiceLabel = selectedVoice
    ? formatVoiceLabel(selectedVoice)
    : "Choose voice";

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
  <main class="app">
    <Hero
      languageLabel={selectedLanguageLabel}
      voiceLabel={selectedVoiceLabel}
      {selectedEmoji}
      {settingsOpen}
      onToggleSettings={() => settingsOpen = !settingsOpen}
    />

    <div class="workspace">
      <EmojiGrid
        {emojiGroups}
        {selectedEmoji}
        onSelectEmoji={handleEmojiSelect}
      />

      {#if settingsOpen}
        <button
          type="button"
          class="settings-scrim"
          aria-label="Close voice settings"
          on:click={() => settingsOpen = false}
        ></button>
      {/if}

      <aside
        id="voice-settings"
        class="settings-panel"
        class:is-open={settingsOpen}
        aria-label="Voice settings"
      >
        <div class="settings-heading">
          <h2>Voice Settings</h2>
          <button
            type="button"
            class="panel-close"
            aria-label="Close voice settings"
            on:click={() => settingsOpen = false}
          >
            ×
          </button>
        </div>

        <SpeechControls
          {languages}
          {selectedLanguage}
          {voices}
          {selectedVoiceIndex}
          disabled={controlsDisabled}
          onLanguageChange={handleLanguageChange}
          onVoiceChange={handleVoiceChange}
        />
      </aside>
    </div>
  </main>
  <footer class="app-footer">
    <p>
      Made by
      <a href="https://janwennrich.github.io/" target="_blank">Jan W.</a>
    </p>
  </footer>
</div>
