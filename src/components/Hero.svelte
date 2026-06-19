<script>
  export let languageLabel = "No language";
  export let voiceLabel = "No voice";
  export let selectedEmoji = null;
  export let settingsOpen = false;
  export let onToggleSettings = () => {};
</script>

<header class="app-header">
  <div class="brand-block">
    <p class="app-kicker">Speech board</p>
    <h1>Emoji Speech</h1>
  </div>

  <div class="speech-status" aria-live="polite">
    <span
      class="spoken-preview"
      aria-label={selectedEmoji ? `Selected emoji ${selectedEmoji}` : "No emoji selected"}
    >
      {selectedEmoji ?? "?"}
    </span>
    <div>
      <p>{languageLabel}</p>
      <span>{voiceLabel}</span>
    </div>
  </div>

  <button
    type="button"
    class="settings-button"
    aria-expanded={settingsOpen}
    aria-controls="voice-settings"
    on:click={onToggleSettings}
  >
    <span aria-hidden="true">⚙</span>
    <span class="visually-hidden">Voice settings</span>
  </button>
</header>
