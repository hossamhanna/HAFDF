"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/Icon";
import { LanguagePicker } from "@/components/LanguagePicker";
import { SocialLinks } from "@/components/SocialLinks";
import { useSite } from "@/components/SiteProvider";
import { CONTACT } from "@/lib/content";

export function SiteFooter() {
  const { t } = useSite();
  const pathname = usePathname();
  const link = (id: string) => pathname === "/" ? `#${id}` : `/#${id}`;

  return (
    <footer className="footer">
      <div className="container footer__main">
        <div className="footer__intro">
          <Link href="/" className="brand brand--footer" aria-label="HA Services — home">
            <span className="brand__mark"><Image src="/images/ha-logo.jpg" alt="HA Services logo" fill sizes="54px" /></span>
            <span className="brand__wordmark"><strong>HA <span>Services</span></strong><small>{t("brandTagline")}</small></span>
          </Link>
          <h2>{t("footerStatement")}</h2>
          <p>{t("footerDescription")}</p>
          <SocialLinks />
        </div>
        <div className="footer__column">
          <h3>{t("footerExplore")}</h3>
          <Link href="/">{t("navHome")}</Link>
          <Link href={link("services")}>{t("navServices")}</Link>
          <Link href={link("work")}>{t("navWork")}</Link>
          <Link href={link("about")}>{t("navAbout")}</Link>
          <Link href={link("process")}>{t("navProcess")}</Link>
          <Link href={link("contact")}>{t("navContact")}</Link>
        </div>
        <div className="footer__column">
          <h3>{t("footerServices")}</h3>
          <Link href={link("services")}>{t("serviceWeb")}</Link>
          <Link href={link("services")}>{t("serviceCommerce")}</Link>
          <Link href={link("services")}>{t("serviceWordpress")}</Link>
          <Link href={link("services")}>{t("serviceUI")}</Link>
          <Link href={link("services")}>{t("serviceOptimization")}</Link>
        </div>
        <div className="footer__column footer__contact">
          <h3>{t("footerSocial")}</h3>
          <a href={`mailto:${CONTACT.email}`} dir="ltr">{CONTACT.email}</a>
          <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" dir="ltr">{CONTACT.whatsapp}</a>
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" dir="ltr">{CONTACT.instagramHandle}</a>
          <div className="footer__language"><LanguagePicker /></div>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} HA Services. {t("footerRights")}</p>
        <p className="footer__from"><span className="status-dot" />{t("globalReach")}</p>
        <a href="#top" className="footer__up">{t("footerBackTop")} <Icon name="arrowUpRight" size={16} /></a>
      </div>
    </footer>
  );
}
