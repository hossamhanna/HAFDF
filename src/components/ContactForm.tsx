"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { useSite } from "@/components/SiteProvider";
import { CONTACT, SERVICES } from "@/lib/content";

export function ContactForm() {
  const { t, locale } = useSite();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "validation">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
      setStatus("validation");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, projectType: data.get("projectType"), language: locale, website: data.get("website") }),
      });
      if (!response.ok) throw new Error("Could not send");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="contact-form__head">
        <span className="contact-form__spark"><Icon name="spark" size={21} /></span>
        <div><h3>{t("formTitle")}</h3><p>{t("formNote")}</p></div>
      </div>
      <div className="contact-form__grid">
        <label className="form-field">
          <span>{t("formName")} <span aria-hidden="true">*</span></span>
          <input name="name" autoComplete="name" type="text" placeholder={t("formNamePlaceholder")} required minLength={2} />
        </label>
        <label className="form-field">
          <span>{t("formEmail")} <span aria-hidden="true">*</span></span>
          <input name="email" autoComplete="email" type="email" dir="ltr" placeholder={t("formEmailPlaceholder")} required />
        </label>
      </div>
      <label className="form-field">
        <span>{t("formType")}</span>
        <select name="projectType" defaultValue="">
          <option value="" disabled>{t("formTypePlaceholder")}</option>
          {SERVICES.map((service) => <option key={service.number} value={service.title}>{t(service.title)}</option>)}
          <option value="other">{t("formOther")}</option>
        </select>
      </label>
      <label className="form-field">
        <span>{t("formMessage")} <span aria-hidden="true">*</span></span>
        <textarea name="message" rows={4} minLength={10} required placeholder={t("formMessagePlaceholder")} />
      </label>
      <label className="form-honeypot" aria-hidden="true">Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      <div className="contact-form__bottom">
        <button type="submit" className="button button--dark contact-form__submit" disabled={status === "sending"}>
          {status === "sending" ? <Icon name="loader" size={18} className="spin" /> : <Icon name="send" size={18} />}
          {status === "sending" ? t("formSending") : t("formSubmit")}
        </button>
        <span className="contact-form__secure"><Icon name="shield" size={15} />{t("formNote")}</span>
      </div>
      <div role="status" aria-live="polite" className={`form-status ${status === "success" ? "form-status--success" : ""} ${status === "error" || status === "validation" ? "form-status--error" : ""}`}>
        {status === "success" && t("formSuccess")}
        {status === "validation" && t("formValidation")}
        {status === "error" && <>{t("formError")} <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></>}
      </div>
    </form>
  );
}
