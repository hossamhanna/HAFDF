export const CONTACT = {
  brand: "HA Services",
  whatsapp: "+213784954392",
  whatsappHref: "https://wa.me/213784954392",
  email: "haservices1212@gmail.com",
  instagram: "https://www.instagram.com/ha_services12?fqnt=MXFoN2p0bGxlYWhxdA==",
  instagramHandle: "@ha_services12",
} as const;

export const PROJECT = {
  slug: "sa-perfume",
  name: "SA PERFUME",
  fullName: "SA PERFUME — E-commerce Website",
  liveUrl: "https://skilled-sa-scent-aura.base44.app/",
  image: "/images/sa-perfume.png",
  year: "2025",
} as const;

export const SERVICES = [
  { number: "01", icon: "palette", title: "serviceWeb", description: "serviceWebDesc", accent: "orange" },
  { number: "02", icon: "bag", title: "serviceCommerce", description: "serviceCommerceDesc", accent: "sage" },
  { number: "03", icon: "layers", title: "serviceWordpress", description: "serviceWordpressDesc", accent: "clay" },
  { number: "04", icon: "grid", title: "serviceUI", description: "serviceUIDesc", accent: "sage" },
  { number: "05", icon: "cursor", title: "serviceLanding", description: "serviceLandingDesc", accent: "clay" },
  { number: "06", icon: "refresh", title: "serviceRedesign", description: "serviceRedesignDesc", accent: "orange" },
  { number: "07", icon: "bolt", title: "serviceOptimization", description: "serviceOptimizationDesc", accent: "sage" },
] as const;

export const PROCESS = [
  { number: "01", title: "processDiscover", text: "processDiscoverDesc", icon: "search" },
  { number: "02", title: "processDesign", text: "processDesignDesc", icon: "pen" },
  { number: "03", title: "processBuild", text: "processBuildDesc", icon: "code" },
  { number: "04", title: "processLaunch", text: "processLaunchDesc", icon: "rocket" },
] as const;

export const FAQS = [
  { question: "faq1q", answer: "faq1a" },
  { question: "faq2q", answer: "faq2a" },
  { question: "faq3q", answer: "faq3a" },
  { question: "faq4q", answer: "faq4a" },
] as const;

export const TECH_STACK = ["WordPress", "WooCommerce", "Figma", "HTML & CSS", "JavaScript", "SEO"] as const;
