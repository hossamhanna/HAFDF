"use client";

import { Icon, WhatsAppBrand } from "@/components/Icon";
import { CONTACT } from "@/lib/content";
import { useSite } from "@/components/SiteProvider";

export function SocialLinks({ className = "", size = "normal" }: { className?: string; size?: "normal" | "small" }) {
  const { t } = useSite();
  return (
    <div className={`social-links social-links--${size} ${className}`}>
      <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="social-link social-link--instagram"
        aria-label="Instagram" title="Instagram"><Icon name="instagram" size={19} /></a>
      <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="social-link social-link--whatsapp"
        aria-label={t("chatWhatsApp")} title={t("chatWhatsApp")}><WhatsAppBrand size={19} /></a>
      <a href={`mailto:${CONTACT.email}`} className="social-link social-link--email"
        aria-label={t("emailUs")} title={t("emailUs")}><Icon name="mail" size={19} /></a>
    </div>
  );
}
