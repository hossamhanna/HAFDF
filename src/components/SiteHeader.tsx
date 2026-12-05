"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, WhatsAppBrand } from "@/components/Icon";
import { LanguagePicker } from "@/components/LanguagePicker";
import { useSite } from "@/components/SiteProvider";
import { CONTACT } from "@/lib/content";

const nav = [
  { id: "services", label: "navServices" },
  { id: "work", label: "navWork" },
  { id: "about", label: "navAbout" },
  { id: "process", label: "navProcess" },
  { id: "contact", label: "navContact" },
];

export function SiteHeader() {
  const { t, mode, toggleMode, translating, translationFailed } = useSite();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", close);
    return () => { document.body.classList.remove("menu-open"); window.removeEventListener("keydown", close); };
  }, [menuOpen]);

  const href = (id: string) => pathname === "/" ? `#${id}` : `/#${id}`;

  return (
    <>
      <div className="topline">
        <div className="container topline__inner">
          <span className="topline__status"><span className="status-dot" />{t("announcement")}</span>
          <span className="topline__world"><Icon name="globe" size={13} />{t("globalReach")}</span>
        </div>
      </div>
      <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
        <div className="container site-header__inner">
          <Link href="/" className="brand" aria-label="HA Services — home" onClick={() => setMenuOpen(false)}>
            <span className="brand__mark"><Image src="/images/ha-logo.jpg" alt="HA Services logo" fill sizes="48px" priority /></span>
            <span className="brand__wordmark"><strong>HA <span>Services</span></strong><small>{t("brandTagline")}</small></span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {nav.map((item) => <Link href={href(item.id)} key={item.id}>{t(item.label)}</Link>)}
          </nav>

          <div className="site-header__actions">
            <LanguagePicker compact />
            <button type="button" className="mode-toggle" onClick={toggleMode}
              aria-pressed={mode === "dark"} aria-label={mode === "light" ? t("themeDark") : t("themeLight")}
              title={mode === "light" ? t("themeDark") : t("themeLight")}>
              <Icon name={mode === "light" ? "moon" : "sun"} size={18} />
            </button>
            <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer"
              className="header-whatsapp" aria-label={t("chatWhatsApp")} title={t("chatWhatsApp")}>
              <WhatsAppBrand size={19} />
            </a>
            <Link href={href("contact")} className="header-cta">
              {t("letsTalk")} <Icon name="arrowUpRight" size={17} />
            </Link>
            <button type="button" className={`mobile-menu-button ${menuOpen ? "mobile-menu-button--active" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-menu"
              aria-label={menuOpen ? t("closeMenu") : t("menu")}>
              <Icon name={menuOpen ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>

        <nav id="mobile-menu" className={`mobile-nav ${menuOpen ? "mobile-nav--open" : ""}`}
          aria-label="Mobile navigation" aria-hidden={!menuOpen}>
          <div className="mobile-nav__inner">
            {nav.map((item, index) => (
              <Link href={href(item.id)} key={item.id} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>
                <span className="mobile-nav__number">0{index + 1}</span>
                {t(item.label)}
                <Icon name="arrowUpRight" size={20} />
              </Link>
            ))}
            <div className="mobile-nav__bottom">
              <span>{t("globalReach")}</span>
              <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1}>
                {t("chatWhatsApp")} <WhatsAppBrand size={18} />
              </a>
            </div>
          </div>
        </nav>
      </header>
      {translating && <div className="translation-progress" role="status"><span className="translation-progress__bar" /><span>{t("translating")}</span></div>}
      {translationFailed && !translating && <div className="translation-fallback" role="status">{t("translationFallback")}</div>}
    </>
  );
}
