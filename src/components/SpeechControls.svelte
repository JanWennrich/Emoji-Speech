<script>
  import { formatVoiceLabel } from "../speech.js";

  export let languages = [];
  export let selectedLanguage = "";
  export let voices = [];
  export let selectedVoiceIndex = "";
  export let disabled = false;
  export let onLanguageChange = () => {};
  export let onVoiceChange = () => {};
</script>

<section class="control-panel" aria-label="Speech settings">
  <label class="control">
    <span>Language</span>
    <select
      aria-label="Language"
      value={selectedLanguage}
      disabled={disabled}
      on:change={(event) => onLanguageChange(event.currentTarget.value)}
    >
      <option value="">Select a language</option>
      {#each languages as language}
        <option value={language.code}>{language.label}</option>
      {/each}
    </select>
  </label>

  <label class="control">
    <span>Voice</span>
    <select
      aria-label="Voice"
      value={selectedVoiceIndex}
      disabled={disabled || !selectedLanguage || voices.length === 0}
      on:change={(event) => onVoiceChange(event.currentTarget.value)}
    >
      <option value="">Select a voice</option>
      {#if voices.length}
        {#each voices as voice, index}
          <option value={String(index)}>{formatVoiceLabel(voice)}</option>
        {/each}
      {:else}
        <option value="" disabled>No voices available for this language</option>
      {/if}
    </select>
  </label>
</section>
