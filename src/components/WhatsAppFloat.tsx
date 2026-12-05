"use client";

import { WhatsAppBrand } from "@/components/Icon";
import { useSite } from "@/components/SiteProvider";
import { CONTACT } from "@/lib/content";

/** Always visible circular contact action; opens the real WhatsApp conversation. */
export function WhatsAppFloat() {
  const { t } = useSite();
  return (
    <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer"
      className="whatsapp-float" aria-label={t("chatWhatsApp")} title={t("chatWhatsApp")}>
      <span className="whatsapp-float__ring" aria-hidden="true" />
      <WhatsAppBrand size={30} />
      <span className="whatsapp-float__tooltip">{t("chatWhatsApp")}</span>
    </a>
  );
}
