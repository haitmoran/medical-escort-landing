(() => {
  const storageKey = "medicalEscortA11yPreferencesV1";

  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey) || "{}");
    const textSizes = new Set(["normal", "large", "xlarge"]);
    const root = document.documentElement;

    root.dataset.a11yText = textSizes.has(saved.text) ? saved.text : "normal";
    if (saved.contrast === true) root.dataset.a11yContrast = "high";
    if (saved.links === true) root.dataset.a11yLinks = "highlight";
    if (saved.spacing === true) root.dataset.a11ySpacing = "wide";
    if (saved.motion === true) root.dataset.a11yMotion = "reduce";
  } catch {
    // The page remains usable with its default accessible styles when storage is unavailable.
  }
})();
