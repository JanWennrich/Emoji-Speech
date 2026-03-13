import emojiGroups from "./emojis.json" with { type: "json" };

const groupTabEmojis = {
  smileys_people: "😀",
  animals_nature: "🦎",
  food_drink: "☕️",
  activities: "⚽️",
  travel_places: "🚘",
  objects: "💡",
  symbols: "#️⃣",
  flags: "🏁"
};

export function buildEmojiGroups() {
  return emojiGroups.map((group) => ({
    ...group,
    tabEmoji: groupTabEmojis[group.id] || group.emojis[0] || "🙂"
  }));
}
