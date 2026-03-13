function collectBrowserLanguageCandidates() {
  const candidates =
    navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "en"];

  const values = [];
  const seen = new Set();

  candidates.forEach((language) => {
    if (!language) {
      return;
    }

    const normalizedLanguage = language.toLowerCase();
    const baseLanguage = normalizedLanguage.split("-")[0];

    [normalizedLanguage, baseLanguage].forEach((value) => {
      if (!value || seen.has(value)) {
        return;
      }

      seen.add(value);
      values.push(value);
    });
  });

  return values;
}

export function orderLanguageOptions(languageOptions) {
  const browserCandidates = collectBrowserLanguageCandidates();
  const browserOption =
    browserCandidates
      .map(
        (candidate) =>
          languageOptions.find((language) => language.code.toLowerCase() === candidate) || null
      )
      .find(Boolean) || null;
  const englishOption =
    languageOptions.find((language) => language.code.toLowerCase() === "en") || null;
  const remainingOptions = languageOptions
    .filter(
      (language) =>
        language.code !== browserOption?.code && language.code !== englishOption?.code
    )
    .sort((a, b) => a.label.localeCompare(b.label));

  return {
    browserLanguage: browserOption?.code || englishOption?.code || languageOptions[0]?.code || null,
    options: [
      ...(browserOption ? [browserOption] : []),
      ...(englishOption && englishOption.code !== browserOption?.code ? [englishOption] : []),
      ...remainingOptions
    ]
  };
}
