"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { useSite } from "@/components/SiteProvider";
import { LANGUAGES, getLanguage } from "@/lib/languages";

export function LanguagePicker({ compact = false }: { compact?: boolean }) {
  const { locale, source, t, setLanguage, translating } = useSite();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selected = getLanguage(locale) || LANGUAGES[0];
  const filtered = LANGUAGES.filter((item) => {
    const needle = query.toLocaleLowerCase();
    return `${item.nativeName} ${item.englishName} ${item.code}`.toLocaleLowerCase().includes(needle);
  });

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeEscape);
    const timer = window.setTimeout(() => searchRef.current?.focus(), 20);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeEscape);
      clearTimeout(timer);
    };
  }, [open]);

  return (
    <div className="language-picker" ref={rootRef}>
      <button type="button" className={`language-trigger ${compact ? "language-trigger--compact" : ""}`}
        onClick={() => { setOpen(!open); setQuery(""); }}
        aria-haspopup="dialog" aria-expanded={open} aria-label={`${t("language")}: ${selected.nativeName}`}>
        {translating ? <Icon name="loader" size={17} className="spin" /> : <Icon name="globe" size={17} />}
        <span className="language-trigger__label">{selected.code.toUpperCase()}</span>
        <Icon name="chevronDown" size={14} className={`language-chevron ${open ? "language-chevron--up" : ""}`} />
      </button>

      {open && (
        <div className="language-panel" role="dialog" aria-label={t("languageHint")}>
          <div className="language-panel__heading">
            <span>{t("languageHint")}</span>
            <button type="button" className="language-panel__close" onClick={() => setOpen(false)} aria-label={t("closeMenu")}>
              <Icon name="close" size={17} />
            </button>
          </div>
          <div className="language-search">
            <Icon name="search" size={17} />
            <input ref={searchRef} type="search" value={query} onChange={(event) => setQuery(event.target.value)}
              placeholder={t("searchLanguage")} aria-label={t("searchLanguage")} />
          </div>
          <div className="language-list" role="listbox" aria-label={t("languageHint")}>
            {filtered.map((item) => (
              <button key={item.code} type="button" role="option" aria-selected={locale === item.code}
                className={`language-option ${locale === item.code ? "language-option--active" : ""}`}
                onClick={() => { setLanguage(item.code); setOpen(false); }}>
                <span className="language-option__names">
                  <span lang={item.code} dir={item.dir}>{item.nativeName}</span>
                  <span className="language-option__english">{item.englishName}</span>
                </span>
                {locale === item.code ? <Icon name="check" size={17} /> : <span className="language-option__code">{item.code.toUpperCase()}</span>}
              </button>
            ))}
            {!filtered.length && <p className="language-empty">{t("searchLanguage")}</p>}
          </div>
          <p className="language-panel__foot">
            <Icon name="spark" size={13} />
            {source === "country" ? t("autoDetected") : t("manualLanguage")}
            <span> · {LANGUAGES.length}</span>
          </p>
        </div>
      )}
    </div>
  );
}
