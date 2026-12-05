"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { COPY, nativeCopy } from "@/lib/copy";
import { getLanguage, languageForCountry, normalizeLanguage } from "@/lib/languages";

type LocaleSource = "saved" | "country" | "browser" | "default" | "manual";

type SiteContextValue = {
  locale: string;
  dir: "rtl" | "ltr";
  source: LocaleSource;
  mode: "light" | "dark";
  translating: boolean;
  translationFailed: boolean;
  t: (key: string) => string;
  setLanguage: (language: string) => void;
  toggleMode: () => void;
};

type TranslationResult = { locale: string; values: Record<string, string>; failed: boolean };
const SiteContext = createContext<SiteContextValue | null>(null);

function persistLanguage(locale: string) {
  try {
    window.localStorage.setItem("ha-language", locale);
    document.cookie = `ha-language=${encodeURIComponent(locale)}; max-age=31536000; path=/; samesite=lax${location.protocol === "https:" ? "; secure" : ""}`;
  } catch {
    // Cookie/localStorage may be disabled. The selection still works for this visit.
  }
}

function browserLanguage(): string | null {
  const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const item of preferences) {
    const language = normalizeLanguage(item);
    if (language) return language;
  }
  return null;
}

/** Direction, geo detection, persistent theme and automatic translations. */
export function SiteProvider({
  children,
  initialLocale,
  initialSource,
  initialTranslations = {},
}: {
  children: ReactNode;
  initialLocale: string;
  initialSource: LocaleSource;
  initialTranslations?: Record<string, string>;
}) {
  const [locale, setLocale] = useState(initialLocale);
  const [source, setSource] = useState<LocaleSource>(initialSource);
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [translationResult, setTranslationResult] = useState<TranslationResult>({
    locale: Object.keys(initialTranslations).length ? initialLocale : "",
    values: initialTranslations,
    failed: false,
  });
  const manualChoice = useRef(false);
  const dir = getLanguage(locale)?.dir ?? "ltr";
  const native = locale === "ar" || locale === "en" || locale === "fr";
  const translating = !native && !translationResult.failed &&
    (translationResult.locale !== locale || Object.keys(translationResult.values).length < Object.keys(COPY).length);
  const translationFailed = !native && translationResult.locale === locale && translationResult.failed;

  const setLanguage = useCallback((language: string) => {
    const resolved = normalizeLanguage(language);
    if (!resolved) return;
    manualChoice.current = true;
    setLocale(resolved);
    setSource("manual");
    persistLanguage(resolved);
  }, []);

  const toggleMode = useCallback(() => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = next === "dark" ? "#111a16" : "#f8f7f4";
    setMode(next);
    try { window.localStorage.setItem("ha-theme", next); } catch {}
  }, []);

  useEffect(() => {
    const savedMode = window.localStorage.getItem("ha-theme");
    const next = savedMode === "dark" ? "dark" : "light";
    // The inline head script already applied the CSS mode before first paint.
    const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = next === "dark" ? "#111a16" : "#f8f7f4";
    queueMicrotask(() => setMode(next));
  }, []);

  // First visit: ?lang= wins, then remembered choice, edge country header,
  // visitor IP geolocation, and finally browser preference.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("lang");
    const chosen = requested ? normalizeLanguage(requested) : null;
    if (chosen) {
      manualChoice.current = true;
      queueMicrotask(() => {
        setLocale(chosen);
        setSource("manual");
        persistLanguage(chosen);
      });
      return;
    }

    if (initialSource === "saved") return;

    const stored = window.localStorage.getItem("ha-language");
    const saved = stored ? normalizeLanguage(stored) : null;
    if (saved) {
      manualChoice.current = true;
      queueMicrotask(() => {
        setLocale(saved);
        setSource("saved");
        persistLanguage(saved);
      });
      return;
    }

    if (initialSource === "country") {
      persistLanguage(initialLocale);
      return;
    }

    let cancelled = false;
    const fallback = browserLanguage() ?? "en";

    (async () => {
      let country: string | null = null;
      try {
        const response = await fetch("/api/locale", { cache: "no-store" });
        const data = await response.json();
        country = typeof data.country === "string" ? data.country : null;
      } catch {}

      // On hosts without a geo header or a forwarded public IP, the browser
      // asks country.is for the actual visitor's country, not the server's.
      if (!country && !manualChoice.current) {
        try {
          const response = await fetch("https://api.country.is/", {
            signal: AbortSignal.timeout(2200), cache: "no-store",
          });
          const data = await response.json();
          country = typeof data.country === "string" ? data.country : null;
        } catch {}
      }

      if (cancelled || manualChoice.current) return;
      const detected = languageForCountry(country);
      const next = detected ?? fallback;
      setLocale(next);
      setSource(detected ? "country" : "browser");
      persistLanguage(next);
    })();

    return () => { cancelled = true; };
  }, [initialLocale, initialSource]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.documentElement.dataset.locale = locale;
  }, [locale, dir]);

  useEffect(() => {
    if (locale === "ar" || locale === "en" || locale === "fr") return;
    if (locale === initialLocale && Object.keys(initialTranslations).length >= Object.keys(COPY).length) return;
    let cancelled = false;

    fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: locale }),
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Translation unavailable");
        return response.json();
      })
      .then((data: { translations?: Record<string, string>; partial?: boolean }) => {
        if (!cancelled) setTranslationResult({ locale, values: data.translations ?? {}, failed: Boolean(data.partial) });
      })
      .catch(() => {
        if (!cancelled) setTranslationResult({ locale, values: {}, failed: true });
      });

    return () => { cancelled = true; };
  }, [locale, initialLocale, initialTranslations]);

  const t = useCallback((key: string) => {
    if (locale === "ar" || locale === "en" || locale === "fr") return nativeCopy(key, locale);
    return (translationResult.locale === locale && translationResult.values[key]) || COPY[key]?.en || key;
  }, [locale, translationResult]);

  const value = useMemo(() => ({
    locale, dir, source, mode, translating, translationFailed, t, setLanguage, toggleMode,
  }), [locale, dir, source, mode, translating, translationFailed, t, setLanguage, toggleMode]);

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used inside SiteProvider");
  return context;
}
