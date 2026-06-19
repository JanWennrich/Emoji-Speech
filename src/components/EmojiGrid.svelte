<script>
  import { tick } from "svelte";

  export let emojiGroups = [];
  export let selectedEmoji = null;
  export let onSelectEmoji = () => {};

  let activeGroupId = "";
  let activeGroup = null;
  let emojiListElement = null;

  $: if (emojiGroups.length > 0 && !emojiGroups.some((group) => group.id === activeGroupId)) {
    activeGroupId = emojiGroups[0].id;
  }

  $: activeGroup = emojiGroups.find((group) => group.id === activeGroupId) ?? null;

  async function selectGroup(groupId) {
    activeGroupId = groupId;
    await tick();
    emojiListElement?.scrollTo({ top: 0, behavior: "auto" });
  }
</script>

<section class="emoji-browser">
  <div class="emoji-tabs" role="tablist" aria-label="Emoji categories">
    {#each emojiGroups as group}
      <button
        type="button"
        role="tab"
        class="emoji-tab"
        class:is-active={activeGroupId === group.id}
        aria-selected={activeGroupId === group.id}
        aria-controls={`emoji-panel-${group.id}`}
        on:click={() => selectGroup(group.id)}
      >
        <span class="emoji-tab-icon" aria-hidden="true">{group.tabEmoji}</span>
        <span>{group.label}</span>
      </button>
    {/each}
  </div>

  {#if activeGroup}
    <div
      id={`emoji-panel-${activeGroup.id}`}
      role="tabpanel"
      aria-label={`${activeGroup.label} emoji`}
    >
      <ul class="emoji-list" bind:this={emojiListElement}>
        {#each activeGroup.emojis as emoji}
          <li>
            <button
              type="button"
              class="emoji-card"
              class:is-active={selectedEmoji === emoji}
              aria-label={emoji}
              on:click={() => onSelectEmoji(emoji)}
            >
              <span class="emoji-symbol">{emoji}</span>
            </button>
          </li>
        {/each}
      </ul>
    </div>
  {:else}
    <p class="emoji-empty">No emoji available in this category.</p>
  {/if}
</section>
