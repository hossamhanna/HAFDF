"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon, WhatsAppBrand, type IconName } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SiteFrame } from "@/components/SiteFrame";
import { SocialLinks } from "@/components/SocialLinks";
import { ContactForm } from "@/components/ContactForm";
import { useSite } from "@/components/SiteProvider";
import { CONTACT, FAQS, PROCESS, PROJECT, SERVICES, TECH_STACK } from "@/lib/content";

function SectionLabel({ number, text }: { number: string; text: string }) {
  return <p className="section-label"><span className="section-label__number">{number}</span><span className="section-label__line" /><span>{text}</span></p>;
}

function ArrowLink({ href, children, external = false, className = "" }: { href: string; children: React.ReactNode; external?: boolean; className?: string }) {
  const inner = <>{children}<Icon name="arrowUpRight" size={18} /></>;
  return external
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={`text-link ${className}`}>{inner}</a>
    : <Link href={href} className={`text-link ${className}`}>{inner}</Link>;
}

function Hero() {
  const { t } = useSite();
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow"><span className="hero__eyebrow-icon"><Icon name="spark" size={14} /></span>{t("heroEyebrow")}</p>
          <h1 id="hero-title" className="hero__title">
            <span>{t("heroTitleA")}</span>
            <span className="hero__title-accent">{t("heroTitleB")}<i aria-hidden="true" /></span>
          </h1>
          <p className="hero__description">{t("heroBody")}</p>
          <div className="hero__buttons">
            <Link href="#contact" className="button button--dark">{t("heroPrimary")}<Icon name="arrowUpRight" size={19} /></Link>
            <Link href="#work" className="button button--outline">{t("heroSecondary")}<Icon name="arrow" size={18} /></Link>
          </div>
          <div className="hero__footnote"><span className="hero__footnote-icon"><Icon name="check" size={18} /></span><span>{t("heroProof")}</span></div>
        </div>

        <div className="hero__visual">
          <div className="hero__visual-bg" aria-hidden="true" />
          <div className="hero__photo">
            <Image src="/images/hero-studio.png" alt="Sculptural visual representing thoughtful digital design" fill sizes="(max-width: 900px) 92vw, 48vw" priority className="hero__photo-img" />
          </div>
          <div className="hero__orbit" aria-hidden="true"><span>✳</span></div>
          <div className="hero__browser" aria-hidden="true">
            <div className="hero__browser-top"><span className="browser-dots"><i /><i /><i /></span><span className="browser-url">sa-perfume.shop</span><span className="browser-nav-lines"><i /><i /></span></div>
            <div className="hero__browser-body"><div className="browser-copy"><span className="browser-overline">THE ART OF SCENT</span><span className="browser-title">SA<br />PERFUME</span><span className="browser-textline" /><span className="browser-textline browser-textline--short" /><span className="browser-button">Explore collection <span>↗</span></span></div><div className="browser-product"><Image src="/images/sa-perfume.png" alt="" fill sizes="240px" /></div></div>
          </div>
          <div className="hero__float-card"><span className="hero__float-card-icon"><Icon name="spark" size={18} /></span><span><strong>{t("heroCardLabel")}</strong><small>{t("heroCardText")}</small></span></div>
          <span className="hero__visual-note" aria-hidden="true">HA / DIGITAL STUDIO © 2026</span>
        </div>
      </div>
      <div className="container hero__scroll"><span>{t("heroScroll")}</span><span className="hero__scroll-line" /><Icon name="arrow" size={16} /></div>
    </section>
  );
}

function ValueStrip() {
  const { t } = useSite();
  const items: { icon: IconName; key: string }[] = [
    { icon: "compass", key: "stripStrategy" }, { icon: "palette", key: "stripDesign" },
    { icon: "bolt", key: "stripPerformance" }, { icon: "globe", key: "stripWorld" },
  ];
  return <div className="value-strip"><div className="container value-strip__inner">{items.map((item, index) => (
    <div className="value-strip__item" key={item.key}><span className="value-strip__icon"><Icon name={item.icon} size={19} /></span><span>{t(item.key)}</span>{index !== items.length - 1 && <i className="value-strip__divider" aria-hidden="true" />}</div>
  ))}</div></div>;
}

function ServicesSection() {
  const { t } = useSite();
  return <section className="section services-section" id="services" aria-labelledby="services-title">
    <div className="container">
      <Reveal><div className="section-heading section-heading--split">
        <div><SectionLabel number="01" text={t("servicesEyebrow")} /><h2 id="services-title" className="section-title">{t("servicesTitleA")}<br /><em>{t("servicesTitleB")}</em></h2></div>
        <div className="section-heading__aside"><p>{t("servicesBody")}</p><ArrowLink href="/services">{t("viewAllServices")}</ArrowLink></div>
      </div></Reveal>
      <div className="services-grid">
        {SERVICES.map((service, index) => <Reveal key={service.number} delay={Math.min(index % 3, 2) * 70} className={`service-cell ${index === 0 ? "service-cell--featured" : ""}`}>
          <article className={`service-card service-card--${service.accent} ${index === 0 ? "service-card--featured" : ""}`}>
            <div className="service-card__top"><span className="service-card__icon"><Icon name={service.icon} size={index === 0 ? 27 : 24} /></span><span className="service-card__number">{service.number} / 07</span></div>
            <div className="service-card__body"><h3>{t(service.title)}</h3><p>{t(service.description)}</p></div>
            <Link href="/services" className="service-card__arrow" aria-label={`${t("viewAllServices")}: ${t(service.title)}`}><Icon name="arrowUpRight" size={20} /></Link>
            {index === 0 && <span className="service-card__big-number" aria-hidden="true">01</span>}
          </article>
        </Reveal>)}
        <Reveal className="service-cell service-cell--cta"><Link href="#contact" className="service-cta-card"><span className="service-cta-card__asterisk">✳</span><span className="service-cta-card__text">{t("upNext")}</span><span className="service-cta-card__arrow"><Icon name="arrowUpRight" size={22} /></span></Link></Reveal>
      </div>
    </div>
  </section>;
}

function WorkSection() {
  const { t } = useSite();
  return <section className="section work-section" id="work" aria-labelledby="work-title"><div className="container">
    <Reveal><div className="section-heading section-heading--split"><div><SectionLabel number="02" text={t("workEyebrow")} /><h2 id="work-title" className="section-title">{t("workTitleA")}<br /><em>{t("workTitleB")}</em></h2></div><p className="section-heading__description">{t("workBody")}</p></div></Reveal>
    <Reveal><div className="project-feature">
      <div className="project-feature__image"><Image src={PROJECT.image} alt="Amber perfume bottle on warm limestone steps — SA PERFUME project concept" fill sizes="(max-width: 900px) 100vw, 56vw" className="project-feature__img" /><span className="project-feature__stamp"><span>01</span><span> / PORTFOLIO</span></span></div>
      <div className="project-feature__content"><span className="project-feature__eyebrow"><span className="project-feature__eyebrow-dot" />{t("firstProject")}</span><div className="project-feature__main"><p className="project-feature__category">{t("perfumeCategory")}</p><h3>{PROJECT.name}<span className="project-feature__period">.</span></h3><p className="project-feature__description">{t("perfumeDesc")}</p><div className="project-feature__tags">{["E-commerce", "UI / UX", "Responsive"].map((tag) => <span key={tag}>{tag}</span>)}</div></div><div className="project-feature__actions"><Link href="/work/sa-perfume" className="button button--dark">{t("viewProject")}<Icon name="arrowUpRight" size={18} /></Link><a href={PROJECT.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link">{t("visitWebsite")}<Icon name="arrowUpRight" size={18} /></a></div></div>
    </div></Reveal>
    <Reveal><Link href="#contact" className="next-project"><span className="next-project__asterisk">✳</span><span className="next-project__copy"><strong>{t("upNext")}</strong><small>{t("upNextDesc")}</small></span><span className="next-project__arrow"><Icon name="arrowUpRight" size={23} /></span></Link></Reveal>
  </div></section>;
}

function AboutSection() {
  const { t } = useSite();
  const pillars = [
    { title: "aboutPillar1", text: "aboutPillar1Desc", icon: "compass" as IconName },
    { title: "aboutPillar2", text: "aboutPillar2Desc", icon: "spark" as IconName },
    { title: "aboutPillar3", text: "aboutPillar3Desc", icon: "rocket" as IconName },
  ];
  return <section className="about-section" id="about" aria-labelledby="about-title"><div className="container about-section__inner">
    <Reveal className="about-section__image-wrap"><div className="about-section__image"><Image src="/images/about-studio.png" alt="Warm, light-filled creative workspace of HA Services" fill sizes="(max-width: 900px) 92vw, 42vw" className="about-section__img" /><span className="about-section__image-caption">HA SERVICES / STUDIO</span></div><span className="about-section__image-orbit" aria-hidden="true">✳</span></Reveal>
    <div className="about-section__copy"><Reveal><SectionLabel number="03" text={t("aboutEyebrow")} /><h2 id="about-title" className="section-title section-title--light">{t("aboutTitleA")}<br /><em>{t("aboutTitleB")}</em></h2><p className="about-section__body">{t("aboutBody")}</p></Reveal><div className="about-pillars">{pillars.map((pillar, index) => <Reveal key={pillar.title} delay={index * 70}><div className="about-pillar"><span className="about-pillar__icon"><Icon name={pillar.icon} size={20} /></span><div><h3>{t(pillar.title)}</h3><p>{t(pillar.text)}</p></div></div></Reveal>)}</div><ArrowLink href="#contact" className="text-link--light">{t("letsTalk")}</ArrowLink></div>
  </div></section>;
}

function ProcessSection() {
  const { t } = useSite();
  return <section className="section process-section" id="process" aria-labelledby="process-title"><div className="container">
    <Reveal><div className="section-heading section-heading--split"><div><SectionLabel number="04" text={t("processEyebrow")} /><h2 id="process-title" className="section-title">{t("processTitleA")}<br /><em>{t("processTitleB")}</em></h2></div><p className="section-heading__description">{t("processBody")}</p></div></Reveal>
    <div className="process-grid">{PROCESS.map((step, index) => <Reveal key={step.number} delay={index * 80}><article className="process-step"><div className="process-step__top"><span>{step.number}</span><span className="process-step__icon"><Icon name={step.icon as IconName} size={23} /></span></div><h3>{t(step.title)}</h3><p>{t(step.text)}</p>{index < PROCESS.length - 1 && <span className="process-step__connector" aria-hidden="true" />}</article></Reveal>)}</div>
    <Reveal><div className="tech-strip"><span className="tech-strip__label">{t("stripPerformance")}</span><div>{TECH_STACK.map((tech) => <span key={tech}>{tech}</span>)}</div></div></Reveal>
  </div></section>;
}

function FaqSection() {
  const { t } = useSite();
  return <section className="section faq-section" id="faq" aria-labelledby="faq-title"><div className="container faq-section__inner">
    <Reveal className="faq-section__intro"><SectionLabel number="05" text={t("faqEyebrow")} /><h2 id="faq-title" className="section-title">{t("faqTitleA")}<br /><em>{t("faqTitleB")}</em></h2><p>{t("contactDirect")}</p><a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="button button--outline"><WhatsAppBrand size={19} />{t("chatWhatsApp")}</a></Reveal>
    <div className="faq-list">{FAQS.map((faq, index) => <Reveal key={faq.question} delay={index * 55}><details className="faq-item" open={index === 0}><summary><span className="faq-item__number">0{index + 1}</span><span>{t(faq.question)}</span><span className="faq-item__plus"><Icon name="plus" size={18} /></span></summary><div className="faq-item__answer">{t(faq.answer)}</div></details></Reveal>)}</div>
  </div></section>;
}

function ContactSection() {
  const { t } = useSite();
  return <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="container contact-section__inner"><div className="contact-section__copy"><Reveal><SectionLabel number="06" text={t("contactEyebrow")} /><h2 id="contact-title" className="section-title">{t("contactTitleA")}<br /><em>{t("contactTitleB")}</em></h2><p className="contact-section__body">{t("contactBody")}</p><div className="contact-section__direct"><span>{t("contactDirect")}</span><a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer"><span className="contact-direct-icon"><WhatsAppBrand size={21} /></span>{t("chatWhatsApp")}<Icon name="arrowUpRight" size={16} /></a><a href={`mailto:${CONTACT.email}`}><span className="contact-direct-icon"><Icon name="mail" size={20} /></span>{CONTACT.email}<Icon name="arrowUpRight" size={16} /></a></div><div className="contact-section__social"><SocialLinks /><span>{t("contactInstagram")}</span></div></Reveal></div><Reveal className="contact-section__form-wrap"><ContactForm /></Reveal></div></section>;
}

export function HomePage() {
  return <SiteFrame><Hero /><ValueStrip /><ServicesSection /><WorkSection /><AboutSection /><ProcessSection /><FaqSection /><ContactSection /></SiteFrame>;
}
