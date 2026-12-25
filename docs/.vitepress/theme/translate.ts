import { ref } from "vue";

export interface TranslateLanguage {
  code: string;
  short: string;
  label: string;
}

export const TRANSLATE_LANGUAGES: TranslateLanguage[] = [
  { code: "en", short: "EN", label: "English (Original)" },
  { code: "it", short: "IT", label: "Italiano" },
  { code: "es", short: "ES", label: "Español" },
  { code: "fr", short: "FR", label: "Français" },
  { code: "de", short: "DE", label: "Deutsch" },
  { code: "pt", short: "PT", label: "Português" },
  { code: "nl", short: "NL", label: "Nederlands" },
  { code: "pl", short: "PL", label: "Polski" },
  { code: "ja", short: "JA", label: "日本語" },
  { code: "ko", short: "KO", label: "한국어" },
  { code: "zh-CN", short: "ZH", label: "中文 (简体)" },
];

const STORAGE_KEY = "oryven-docs-lang";
const VALID_CODES = new Set(TRANSLATE_LANGUAGES.map((l) => l.code));

export const currentLang = ref<string>("en");
export const isTranslating = ref<boolean>(false);

let gtScriptPromise: Promise<void> | null = null;
let gtInitialized = false;

declare global {
  interface Window {
    __oryvenInitGoogleTranslate?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (
          options: {
            pageLanguage: string;
            includedLanguages: string;
            autoDisplay: boolean;
          },
          containerId: string,
        ) => unknown;
      };
    };
  }
}

const UNTRANSLATABLE_SELECTORS = [
  "pre",
  "code",
  "kbd",
  "samp",
  'div[class*="language-"]',
  ".vp-code",
  ".VPNavBarTitle",
  ".oryven-translate-menu",
].join(",");

export function markUntranslatableElements(): void {
  if (typeof document === "undefined") return;
  const nodes = document.querySelectorAll(UNTRANSLATABLE_SELECTORS);
  for (const el of nodes) {
    if (!el.classList.contains("notranslate")) {
      el.classList.add("notranslate");
    }
    if (el.getAttribute("translate") !== "no") {
      el.setAttribute("translate", "no");
    }
  }
}

function readCookieLang(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
  if (!match) return null;
  const parts = decodeURIComponent(match[1]).split("/");
  const target = parts[2];
  return target && VALID_CODES.has(target) ? target : null;
}

function writeGoogTransCookie(langCode: string | null): void {
  if (typeof document === "undefined") return;
  const host = window.location.hostname;
  const isLocal = host === "localhost" || /^[\d.]+$/.test(host) || !host.includes(".");
  const rootDomain = isLocal ? null : `.${host.split(".").slice(-2).join(".")}`;

  if (!langCode || langCode === "en") {
    const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    document.cookie = `googtrans=; ${expired}`;
    if (rootDomain) {
      document.cookie = `googtrans=; ${expired}; domain=${rootDomain}`;
    }
    document.cookie = `googtrans=; ${expired}; domain=${host}`;
    return;
  }

  const value = `/en/${langCode}`;
  document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
  if (rootDomain) {
    document.cookie = `googtrans=${value}; path=/; domain=${rootDomain}; SameSite=Lax`;
  }
}

function ensureHostContainer(): void {
  if (typeof document === "undefined") return;
  if (document.getElementById("oryven-gt-host")) return;
  const host = document.createElement("div");
  host.id = "oryven-gt-host";
  host.className = "notranslate";
  host.setAttribute("aria-hidden", "true");
  host.style.display = "none";
  document.body.appendChild(host);
}

function ensureGoogleTranslateLoaded(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (gtInitialized) return Promise.resolve();
  if (gtScriptPromise) return gtScriptPromise;

  ensureHostContainer();

  gtScriptPromise = new Promise<void>((resolve, reject) => {
    window.__oryvenInitGoogleTranslate = () => {
      try {
        const TranslateElement = window.google?.translate?.TranslateElement;
        if (TranslateElement) {
          new TranslateElement(
            {
              pageLanguage: "en",
              includedLanguages: TRANSLATE_LANGUAGES.filter((l) => l.code !== "en")
                .map((l) => l.code)
                .join(","),
              autoDisplay: false,
            },
            "oryven-gt-host",
          );
          gtInitialized = true;
        }
        resolve();
      } catch (err) {
        reject(err);
      }
    };

    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=__oryvenInitGoogleTranslate";
    script.async = true;
    script.onerror = () => {
      gtScriptPromise = null;
      reject(new Error("Failed to load Google Translate"));
    };
    document.head.appendChild(script);
  });

  return gtScriptPromise;
}

function triggerComboChange(langCode: string, attempts = 25): void {
  if (typeof document === "undefined") return;
  const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (combo) {
    combo.value = langCode;
    combo.dispatchEvent(new Event("change", { bubbles: true }));
    isTranslating.value = false;
    return;
  }
  if (attempts > 0) {
    window.setTimeout(() => triggerComboChange(langCode, attempts - 1), 120);
  } else {
    isTranslating.value = false;
  }
}

export function initTranslateOnMount(): void {
  if (typeof window === "undefined") return;
  markUntranslatableElements();

  const stored = window.localStorage.getItem(STORAGE_KEY);
  const cookieLang = readCookieLang();
  const initial =
    (stored && VALID_CODES.has(stored) ? stored : null) || cookieLang || "en";

  currentLang.value = initial;

  if (initial !== "en") {
    writeGoogTransCookie(initial);
    isTranslating.value = true;
    ensureGoogleTranslateLoaded()
      .then(() => {
        markUntranslatableElements();
        triggerComboChange(initial);
      })
      .catch(() => {
        isTranslating.value = false;
      });
  }
}

export async function setTranslateLanguage(langCode: string): Promise<void> {
  if (typeof window === "undefined") return;
  if (!VALID_CODES.has(langCode)) return;

  if (langCode === "en") {
    const wasTranslated = currentLang.value !== "en" || Boolean(readCookieLang());
    currentLang.value = "en";
    window.localStorage.removeItem(STORAGE_KEY);
    writeGoogTransCookie(null);
    if (wasTranslated) {
      window.location.reload();
    }
    return;
  }

  currentLang.value = langCode;
  window.localStorage.setItem(STORAGE_KEY, langCode);
  writeGoogTransCookie(langCode);
  markUntranslatableElements();

  isTranslating.value = true;
  try {
    await ensureGoogleTranslateLoaded();
    triggerComboChange(langCode);
  } catch {
    isTranslating.value = false;
  }
}

export function reapplyTranslateOnRouteChange(): void {
  if (typeof window === "undefined") return;
  window.setTimeout(() => {
    markUntranslatableElements();
    if (currentLang.value !== "en" && gtInitialized) {
      triggerComboChange(currentLang.value, 10);
    }
  }, 80);
}
