"use client";

import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Icon, WhatsAppBrand } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SiteFrame } from "@/components/SiteFrame";
import { SocialLinks } from "@/components/SocialLinks";
import { useSite } from "@/components/SiteProvider";
import { CONTACT, PROCESS, PROJECT, SERVICES, TECH_STACK } from "@/lib/content";

function PageIntro({ kicker, title, body, number }: { kicker: string; title: string; body: string; number: string }) {
  return <div className="inner-hero"><div className="container"><p className="section-label"><span className="section-label__number">{number}</span><span className="section-label__line" /><span>{kicker}</span></p><h1>{title}</h1><p>{body}</p></div><span className="inner-hero__decoration" aria-hidden="true">✳</span></div>;
}

function SimpleCTA() {
  const { t } = useSite();
  return <section className="inner-cta"><div className="container inner-cta__inner"><div><p className="section-label"><span className="section-label__number">✳</span><span className="section-label__line" /><span>{t("contactEyebrow")}</span></p><h2>{t("contactTitleB")}</h2></div><Link href="/#contact" className="button button--light">{t("heroPrimary")}<Icon name="arrowUpRight" size={19} /></Link></div></section>;
}

export function ServicesInnerPage() {
  const { t } = useSite();
  return <SiteFrame><PageIntro number="01" kicker={t("servicesEyebrow")} title={t("servicePageTitle")} body={t("servicePageDesc")} />
    <section className="inner-section"><div className="container detailed-services">{SERVICES.map((service, index) => <Reveal key={service.number} delay={(index % 2) * 80}><article className="detailed-service"><div className="detailed-service__heading"><span className="detailed-service__icon"><Icon name={service.icon} size={30} /></span><span className="detailed-service__number">{service.number} / 07</span></div><h2>{t(service.title)}</h2><p>{t(service.description)}</p><div className="detailed-service__foot"><Link href="/#contact">{t("servicePageCTA")}<Icon name="arrowUpRight" size={18} /></Link></div></article></Reveal>)}</div></section><SimpleCTA />
  </SiteFrame>;
}

export function WorkInnerPage() {
  const { t } = useSite();
  return <SiteFrame><PageIntro number="02" kicker={t("workEyebrow")} title={t("workTitleA")} body={t("noFakeProof")} />
    <section className="inner-section"><div className="container work-list"><Link href="/work/sa-perfume" className="work-list__image"><Image src={PROJECT.image} alt="Amber perfume bottle, SA PERFUME portfolio project" fill sizes="(max-width: 850px) 92vw, 48vw" /></Link><div className="work-list__content"><span className="project-feature__eyebrow"><span className="project-feature__eyebrow-dot" />{t("firstProject")}</span><p className="project-feature__category">{t("perfumeCategory")}</p><h2>SA PERFUME<span className="project-feature__period">.</span></h2><p>{t("perfumeDesc")}</p><div className="work-list__links"><Link href="/work/sa-perfume" className="button button--dark">{t("viewProject")}<Icon name="arrowUpRight" size={18} /></Link><a href={PROJECT.liveUrl} className="button button--outline" target="_blank" rel="noopener noreferrer">{t("visitWebsite")}<Icon name="arrowUpRight" size={18} /></a></div></div></div></section><SimpleCTA />
  </SiteFrame>;
}

export function ProjectInnerPage() {
  const { t } = useSite();
  return <SiteFrame><div className="project-hero"><div className="container project-hero__inner"><Link href="/work" className="project-hero__back"><Icon name="arrow" size={17} />{t("projectBack")}</Link><div className="project-hero__heading"><div><p className="project-feature__category">{t("perfumeCategory")}</p><h1>SA PERFUME<span>.</span></h1><p>{t("perfumeDesc")}</p></div><a href={PROJECT.liveUrl} target="_blank" rel="noopener noreferrer" className="button button--dark">{t("visitWebsite")}<Icon name="arrowUpRight" size={18} /></a></div></div></div>
    <div className="container"><div className="project-cover"><Image src={PROJECT.image} alt="Amber perfume bottle on warm limestone steps — SA PERFUME concept" fill sizes="(max-width: 850px) 100vw, 1200px" priority /><span className="project-cover__label">{t("firstProject")}</span></div></div>
    <section className="inner-section project-story"><div className="container project-story__grid"><div className="project-story__intro"><p className="section-label"><span className="section-label__number">01</span><span className="section-label__line" /><span>{t("projectOverview")}</span></p><h2>{t("projectOverview")}</h2><p>{t("projectHonesty")}</p><div className="project-story__chips">{TECH_STACK.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div></div><div className="project-story__details"><div><span>01 / {t("projectChallenge")}</span><h3>{t("projectChallenge")}</h3><p>{t("projectChallengeText")}</p></div><div><span>02 / {t("projectApproach")}</span><h3>{t("projectApproach")}</h3><p>{t("projectApproachText")}</p></div></div></div></section><SimpleCTA />
  </SiteFrame>;
}

export function AboutInnerPage() {
  const { t } = useSite();
  return <SiteFrame><PageIntro number="03" kicker={t("aboutEyebrow")} title={t("aboutTitleB")} body={t("aboutBody")} />
    <section className="inner-section"><div className="container about-page"><div className="about-page__photo"><Image src="/images/about-studio.png" alt="Warm, light-filled HA Services creative workspace" fill sizes="(max-width: 900px) 92vw, 50vw" /></div><div className="about-page__text"><p className="section-label"><span className="section-label__number">HA</span><span className="section-label__line" /><span>{t("aboutEyebrow")}</span></p><h2>{t("aboutTitleA")}<br /><em>{t("aboutTitleB")}</em></h2><p>{t("aboutBody")}</p><ul>{["aboutPillar1", "aboutPillar2", "aboutPillar3"].map((key) => <li key={key}><Icon name="check" size={17} />{t(key)}</li>)}</ul><Link href="/#contact" className="button button--dark">{t("heroPrimary")}<Icon name="arrowUpRight" size={18} /></Link></div></div></section>
    <section className="inner-section inner-section--muted"><div className="container"><div className="section-heading"><p className="section-label"><span className="section-label__number">04</span><span className="section-label__line" /><span>{t("processEyebrow")}</span></p><h2 className="section-title">{t("processTitleA")} <em>{t("processTitleB")}</em></h2></div><div className="process-grid">{PROCESS.map((item) => <article key={item.number} className="process-step"><div className="process-step__top"><span>{item.number}</span><span className="process-step__icon"><Icon name={item.icon} size={23} /></span></div><h3>{t(item.title)}</h3><p>{t(item.text)}</p></article>)}</div></div></section><SimpleCTA />
  </SiteFrame>;
}

export function ContactInnerPage() {
  const { t } = useSite();
  return <SiteFrame><PageIntro number="06" kicker={t("contactEyebrow")} title={t("contactTitleA")} body={t("contactBody")} />
    <section className="inner-section"><div className="container contact-page"><div className="contact-page__info"><h2>{t("contactTitleB")}</h2><p>{t("contactDirect")}</p><a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="contact-page__link"><span className="contact-page__icon contact-page__icon--wa"><WhatsAppBrand size={22} /></span><span><small>WhatsApp</small><strong dir="ltr">{CONTACT.whatsapp}</strong></span><Icon name="arrowUpRight" size={18} /></a><a href={`mailto:${CONTACT.email}`} className="contact-page__link"><span className="contact-page__icon"><Icon name="mail" size={22} /></span><span><small>{t("formEmail")}</small><strong dir="ltr">{CONTACT.email}</strong></span><Icon name="arrowUpRight" size={18} /></a><a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="contact-page__link"><span className="contact-page__icon contact-page__icon--ig"><Icon name="instagram" size={22} /></span><span><small>Instagram</small><strong dir="ltr">{CONTACT.instagramHandle}</strong></span><Icon name="arrowUpRight" size={18} /></a><SocialLinks className="contact-page__social" /></div><ContactForm /></div></section>
  </SiteFrame>;
}
