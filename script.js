const header = document.querySelector("[data-header]");
const menuButton = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const mobileLinks = mobileMenu ? [...mobileMenu.querySelectorAll("a")] : [];
const revealItems = [...document.querySelectorAll(".reveal")];
const journey = document.querySelector("[data-journey]");
const form = document.querySelector("[data-contact-form]");
const stickyCta = document.querySelector(".mobile-sticky-cta");
const contactSection = document.querySelector("#contact");
const footer = document.querySelector(".site-footer");
const pageLanguageSwitch = document.querySelector("[data-language-switch]");
const pageLanguage = document.documentElement.lang === "en" ? "en" : "he";
const uiCopy = {
  he: {
    menuOpen: "פתיחת תפריט",
    menuClose: "סגירת תפריט",
    textSizes: { normal: "רגיל", large: "גדול", xlarge: "גדול מאוד" },
    textSizeAnnouncement: (size) => `גודל הטקסט והתצוגה הוגדר ל${size}.`,
    accessibilityFeatures: {
      contrast: "ניגודיות גבוהה",
      links: "הדגשת קישורים",
      spacing: "ריווח קריא",
      motion: "עצירת אנימציות",
    },
    enabled: "הופעלה",
    disabled: "בוטלה",
    reset: "כל התאמות הנגישות אופסו.",
    invalidForm: "יש לתקן את השדות המסומנים לפני שליחת הפנייה.",
    demoForm: "הטופס פועל כרגע במצב הדגמה. יש לחבר כתובת יעד לפני העלאת האתר לאוויר.",
    sending: "שולח...",
    success: "תודה. הבקשה התקבלה וניצור עמכם קשר בהקדם.",
    error: "לא הצלחנו לשלוח את הבקשה. אנא נסו שוב מאוחר יותר.",
  },
  en: {
    menuOpen: "Open menu",
    menuClose: "Close menu",
    textSizes: { normal: "Normal", large: "Large", xlarge: "Extra Large" },
    textSizeAnnouncement: (size) => `Text and display size set to ${size}.`,
    accessibilityFeatures: {
      contrast: "High contrast",
      links: "Link highlighting",
      spacing: "Readable spacing",
      motion: "Animation pause",
    },
    enabled: "enabled",
    disabled: "disabled",
    reset: "All accessibility preferences have been reset.",
    invalidForm: "Please correct the highlighted fields before submitting your enquiry.",
    demoForm: "This form is currently operating in demonstration mode. A submission endpoint must be connected before the website is published.",
    sending: "Sending...",
    success: "Thank you. Your enquiry has been received, and we will contact you shortly.",
    error: "We were unable to submit your enquiry. Please try again later.",
  },
}[pageLanguage];

if (pageLanguageSwitch) {
  const supportedSectionHashes = new Set(["#top", "#services", "#equipment", "#contact"]);
  const syncLanguageSwitchTarget = () => {
    const target = pageLanguageSwitch.dataset.languageTarget;
    const sectionHash = supportedSectionHashes.has(window.location.hash) ? window.location.hash : "";
    pageLanguageSwitch.href = `${target}${sectionHash}`;
  };

  syncLanguageSwitchTarget();
  window.addEventListener("hashchange", syncLanguageSwitchTarget);
}
const accessibilityWidget = document.querySelector("[data-a11y-widget]");
const accessibilityTrigger = accessibilityWidget?.querySelector("[data-a11y-trigger]");
const accessibilityPanel = accessibilityWidget?.querySelector("[data-a11y-panel]");
const accessibilityClose = accessibilityWidget?.querySelector("[data-a11y-close]");
const accessibilityStatus = accessibilityWidget?.querySelector("[data-a11y-status]");
const accessibilityTextOptions = accessibilityWidget
  ? [...accessibilityWidget.querySelectorAll("[data-a11y-text]")]
  : [];
const accessibilityToggleButtons = accessibilityWidget
  ? [...accessibilityWidget.querySelectorAll("[data-a11y-toggle]")]
  : [];
const accessibilityReset = accessibilityWidget?.querySelector("[data-a11y-reset]");
let closeAccessibilityPanel = () => {};

const accessibilityStorageKey = "medicalEscortA11yPreferencesV1";
const accessibilityDefaults = {
  text: "normal",
  contrast: false,
  links: false,
  spacing: false,
  motion: false,
};

const readAccessibilityPreferences = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(accessibilityStorageKey) || "{}");
    const allowedTextSizes = new Set(["normal", "large", "xlarge"]);
    return {
      text: allowedTextSizes.has(saved.text) ? saved.text : accessibilityDefaults.text,
      contrast: saved.contrast === true,
      links: saved.links === true,
      spacing: saved.spacing === true,
      motion: saved.motion === true,
    };
  } catch {
    return { ...accessibilityDefaults };
  }
};

const accessibilityPreferences = readAccessibilityPreferences();

const applyAccessibilityPreferences = (save = true) => {
  const root = document.documentElement;
  root.dataset.a11yText = accessibilityPreferences.text;

  ["contrast", "links", "spacing", "motion"].forEach((preference) => {
    if (accessibilityPreferences[preference]) {
      root.dataset[`a11y${preference[0].toUpperCase()}${preference.slice(1)}`] =
        preference === "contrast" ? "high" :
        preference === "links" ? "highlight" :
        preference === "spacing" ? "wide" : "reduce";
    } else {
      delete root.dataset[`a11y${preference[0].toUpperCase()}${preference.slice(1)}`];
    }
  });

  accessibilityTextOptions.forEach((option) => {
    option.checked = option.value === accessibilityPreferences.text;
  });

  accessibilityToggleButtons.forEach((button) => {
    const preference = button.dataset.a11yToggle;
    button.setAttribute("aria-pressed", String(accessibilityPreferences[preference]));
  });

  if (save) {
    try {
      window.localStorage.setItem(accessibilityStorageKey, JSON.stringify(accessibilityPreferences));
    } catch {
      // The preferences still apply for this visit when storage is unavailable.
    }
  }
};

const focusDestination = (element) => {
  if (!element) return;
  const hadTabindex = element.hasAttribute("tabindex");
  if (!hadTabindex) element.setAttribute("tabindex", "-1");
  element.focus({ preventScroll: true });
  if (!hadTabindex) {
    element.addEventListener("blur", () => element.removeAttribute("tabindex"), { once: true });
  }
};

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const closeMenu = (restoreFocus = false) => {
  if (!menuButton || !mobileMenu || mobileMenu.hidden) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.querySelector(".sr-only").textContent = uiCopy.menuOpen;
  mobileMenu.hidden = true;
  header?.classList.remove("menu-active");
  document.body.classList.remove("menu-open");
  if (restoreFocus) menuButton.focus();
};

const toggleMenu = () => {
  if (!menuButton || !mobileMenu) return;
  const willOpen = mobileMenu.hidden;
  if (willOpen) closeAccessibilityPanel(false);
  menuButton.setAttribute("aria-expanded", String(willOpen));
  menuButton.querySelector(".sr-only").textContent = willOpen ? uiCopy.menuClose : uiCopy.menuOpen;
  mobileMenu.hidden = !willOpen;
  header?.classList.toggle("menu-active", willOpen);
  document.body.classList.toggle("menu-open", willOpen);
};

if (accessibilityWidget && accessibilityTrigger && accessibilityPanel) {
  const announceAccessibilityChange = (message) => {
    if (!accessibilityStatus) return;
    accessibilityStatus.textContent = "";
    window.setTimeout(() => {
      accessibilityStatus.textContent = message;
    }, 20);
  };

  const setAccessibilityPanel = (isOpen, restoreFocus = false) => {
    accessibilityTrigger.setAttribute("aria-expanded", String(isOpen));
    accessibilityPanel.hidden = !isOpen;

    if (isOpen) {
      closeMenu(false);
      window.requestAnimationFrame(() => accessibilityClose?.focus());
    } else if (restoreFocus) {
      accessibilityTrigger.focus();
    }
  };

  closeAccessibilityPanel = (restoreFocus = true) => {
    if (accessibilityPanel.hidden) return;
    setAccessibilityPanel(false, restoreFocus);
  };

  accessibilityTrigger.addEventListener("click", () => {
    setAccessibilityPanel(accessibilityPanel.hidden, true);
  });

  accessibilityClose?.addEventListener("click", () => closeAccessibilityPanel(true));

  accessibilityTextOptions.forEach((option) => {
    option.addEventListener("change", () => {
      if (!option.checked) return;
      accessibilityPreferences.text = option.value;
      applyAccessibilityPreferences();
      announceAccessibilityChange(uiCopy.textSizeAnnouncement(uiCopy.textSizes[option.value]));
    });
  });

  accessibilityToggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const preference = button.dataset.a11yToggle;
      accessibilityPreferences[preference] = !accessibilityPreferences[preference];
      applyAccessibilityPreferences();
      const action = accessibilityPreferences[preference] ? uiCopy.enabled : uiCopy.disabled;
      announceAccessibilityChange(`${uiCopy.accessibilityFeatures[preference]} ${action}.`);
    });
  });

  accessibilityReset?.addEventListener("click", () => {
    Object.assign(accessibilityPreferences, accessibilityDefaults);
    applyAccessibilityPreferences(false);
    try {
      window.localStorage.removeItem(accessibilityStorageKey);
    } catch {
      // Nothing else is required when storage is unavailable.
    }
    announceAccessibilityChange(uiCopy.reset);
  });

  document.addEventListener("pointerdown", (event) => {
    if (accessibilityPanel.hidden || accessibilityWidget.contains(event.target)) return;
    closeAccessibilityPanel(accessibilityPanel.contains(document.activeElement));
  });

  document.addEventListener("focusin", (event) => {
    if (accessibilityPanel.hidden || accessibilityWidget.contains(event.target)) return;
    closeAccessibilityPanel(false);
  });

  accessibilityWidget.hidden = false;
  applyAccessibilityPreferences(false);
}

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });
menuButton?.addEventListener("click", toggleMenu);
mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const destination = document.querySelector(link.hash);
    closeMenu();
    window.setTimeout(
      () => focusDestination(destination?.querySelector("h2") || destination),
      400,
    );
  });
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 960) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeMenu(true);
  closeAccessibilityPanel(true);
});

stickyCta?.addEventListener("click", () => {
  window.setTimeout(() => focusDestination(contactSection?.querySelector("h2")), 400);
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -45px" },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
  document.documentElement.classList.add("reveal-ready");

  if (journey) {
    const journeyObserver = new IntersectionObserver(
      ([entry], observer) => {
        if (!entry.isIntersecting) return;
        journey.classList.add("is-visible");
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    journeyObserver.observe(journey);
  }

  if (stickyCta && contactSection) {
    const stickyBlockers = new Set();
    const stickyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) stickyBlockers.add(entry.target);
          else stickyBlockers.delete(entry.target);
        });

        const isHidden = stickyBlockers.size > 0;
        if (isHidden && document.activeElement === stickyCta) {
          focusDestination(contactSection.querySelector("h2"));
        }
        stickyCta.style.opacity = isHidden ? "0" : "1";
        stickyCta.style.pointerEvents = isHidden ? "none" : "auto";
        stickyCta.setAttribute("aria-hidden", String(isHidden));
        if (isHidden) stickyCta.setAttribute("tabindex", "-1");
        else stickyCta.removeAttribute("tabindex");
      },
      { threshold: 0.01 },
    );
    stickyObserver.observe(contactSection);
    if (footer) stickyObserver.observe(footer);
  }
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
  journey?.classList.add("is-visible");
}

document.querySelectorAll("[data-year]").forEach((item) => {
  item.textContent = new Date().getFullYear();
});

if (form) {
  const requiredFields = [...form.querySelectorAll("[required]")];
  const status = form.querySelector(".form-status");
  const submitButton = form.querySelector("button[type='submit']");
  const submitButtonMarkup = submitButton.innerHTML;

  const validateField = (field) => {
    const fieldContainer = field.closest(".form-field, label");
    const value = field.value.trim();
    const digits = value.replace(/\D/g, "");
    const isValid = field.name === "phone"
      ? /^[+\d][\d\s().-]+$/.test(value) && digits.length >= 7 && digits.length <= 15
      : value.length > 0;
    field.setAttribute("aria-invalid", String(!isValid));
    fieldContainer?.classList.toggle("has-error", !isValid);
    return isValid;
  };

  requiredFields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    status.className = "form-status";
    const isValid = requiredFields.map(validateField).every(Boolean);

    if (!isValid) {
      status.textContent = uiCopy.invalidForm;
      status.className = "form-status is-error";
      requiredFields.find((field) => field.getAttribute("aria-invalid") === "true")?.focus();
      return;
    }

    const endpoint = form.dataset.endpoint;

    if (!endpoint) {
      status.textContent = uiCopy.demoForm;
      status.className = "form-status is-demo";
      return;
    }

const payload = Object.fromEntries(new FormData(form));

    // Show success immediately; delivery continues in the background.
    form.reset();
    status.textContent = uiCopy.success;
    status.className = "form-status is-success";
    submitButton.disabled = true;
    window.setTimeout(() => {
      submitButton.disabled = false;
    }, 3000);

    const deliver = async (attempt = 1) => {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
          keepalive: true,
        });

        const result = await response.json().catch(() => null);
        const succeeded = result && (result.success === true || result.success === "true");
        if (!response.ok || !succeeded) throw new Error("Form request failed");
      } catch {
        if (attempt < 3) {
          window.setTimeout(() => deliver(attempt + 1), attempt * 5000);
          return;
        }

        // Delivery failed after retries: restore the enquiry so it can be resent.
        Object.entries(payload).forEach(([name, value]) => {
          const field = form.elements.namedItem(name);
          if (field && "value" in field) field.value = value;
        });
        status.textContent = uiCopy.error;
        status.className = "form-status is-error";
      }
    };

    deliver();
  });
}

// Hide the sticky mobile CTA while an identical contact CTA is on screen.
(() => {
  const sticky = document.querySelector(".mobile-sticky-cta");
  if (!sticky || !("IntersectionObserver" in window)) return;
  const watched = [
    document.querySelector(".hero-actions .button-primary"),
    document.querySelector("#contact"),
  ].filter(Boolean);
  if (!watched.length) return;
  const visible = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      sticky.classList.toggle("is-hidden", visible.size > 0);
    },
    { threshold: 0.15 }
  );
  watched.forEach((el) => observer.observe(el));
})();
