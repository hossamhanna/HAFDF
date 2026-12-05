export type Language = { code: string; nativeName: string; englishName: string; dir: "rtl" | "ltr" };

/**
 * Public language list. Arabic, English and French are hand-written.
 * The other languages are translated on demand through the server API and cached.
 * Every picker item is shown in its own script, so users can find their language.
 */
const rows = [
  ["ar", "العربية", "Arabic"], ["en", "English", "English"], ["fr", "Français", "French"],
  ["es", "Español", "Spanish"], ["pt", "Português", "Portuguese"], ["de", "Deutsch", "German"],
  ["it", "Italiano", "Italian"], ["nl", "Nederlands", "Dutch"], ["ru", "Русский", "Russian"],
  ["tr", "Türkçe", "Turkish"], ["zh-CN", "简体中文", "Chinese (Simplified)"],
  ["zh-TW", "繁體中文", "Chinese (Traditional)"], ["ja", "日本語", "Japanese"],
  ["ko", "한국어", "Korean"], ["hi", "हिन्दी", "Hindi"], ["bn", "বাংলা", "Bengali"],
  ["ur", "اردو", "Urdu"], ["fa", "فارسی", "Persian"], ["he", "עברית", "Hebrew"],
  ["id", "Bahasa Indonesia", "Indonesian"], ["ms", "Bahasa Melayu", "Malay"],
  ["th", "ไทย", "Thai"], ["vi", "Tiếng Việt", "Vietnamese"], ["tl", "Filipino", "Filipino"],
  ["pl", "Polski", "Polish"], ["uk", "Українська", "Ukrainian"], ["ro", "Română", "Romanian"],
  ["el", "Ελληνικά", "Greek"], ["cs", "Čeština", "Czech"], ["sk", "Slovenčina", "Slovak"],
  ["hu", "Magyar", "Hungarian"], ["sv", "Svenska", "Swedish"], ["da", "Dansk", "Danish"],
  ["no", "Norsk", "Norwegian"], ["fi", "Suomi", "Finnish"], ["bg", "Български", "Bulgarian"],
  ["sr", "Српски", "Serbian"], ["hr", "Hrvatski", "Croatian"], ["sl", "Slovenščina", "Slovenian"],
  ["lt", "Lietuvių", "Lithuanian"], ["lv", "Latviešu", "Latvian"], ["et", "Eesti", "Estonian"],
  ["sq", "Shqip", "Albanian"], ["mk", "Македонски", "Macedonian"], ["bs", "Bosanski", "Bosnian"],
  ["be", "Беларуская", "Belarusian"], ["ka", "ქართული", "Georgian"], ["hy", "Հայերեն", "Armenian"],
  ["az", "Azərbaycanca", "Azerbaijani"], ["kk", "Қазақша", "Kazakh"], ["uz", "Oʻzbekcha", "Uzbek"],
  ["mn", "Монгол", "Mongolian"], ["ne", "नेपाली", "Nepali"], ["si", "සිංහල", "Sinhala"],
  ["ta", "தமிழ்", "Tamil"], ["te", "తెలుగు", "Telugu"], ["ml", "മലയാളം", "Malayalam"],
  ["kn", "ಕನ್ನಡ", "Kannada"], ["mr", "मराठी", "Marathi"], ["gu", "ગુજરાતી", "Gujarati"],
  ["pa", "ਪੰਜਾਬੀ", "Punjabi"], ["my", "မြန်မာ", "Burmese"], ["km", "ខ្មែរ", "Khmer"],
  ["lo", "ລາວ", "Lao"], ["ps", "پښتو", "Pashto"], ["sd", "سنڌي", "Sindhi"],
  ["ku", "Kurdî", "Kurdish"], ["sw", "Kiswahili", "Swahili"], ["am", "አማርኛ", "Amharic"],
  ["so", "Soomaali", "Somali"], ["ha", "Hausa", "Hausa"], ["yo", "Yorùbá", "Yoruba"],
  ["ig", "Igbo", "Igbo"], ["zu", "isiZulu", "Zulu"], ["af", "Afrikaans", "Afrikaans"],
  ["mt", "Malti", "Maltese"], ["is", "Íslenska", "Icelandic"], ["ga", "Gaeilge", "Irish"],
  ["cy", "Cymraeg", "Welsh"], ["ca", "Català", "Catalan"], ["eu", "Euskara", "Basque"],
  ["gl", "Galego", "Galician"], ["la", "Latina", "Latin"], ["jv", "Basa Jawa", "Javanese"],
  ["su", "Basa Sunda", "Sundanese"], ["mg", "Malagasy", "Malagasy"],
] as const;

const RTL = new Set(["ar", "ur", "fa", "he", "ps", "sd"]);

export const LANGUAGES: Language[] = rows.map(([code, nativeName, englishName]) => ({
  code, nativeName, englishName, dir: RTL.has(code) ? "rtl" : "ltr",
}));

export function getLanguage(code: string): Language | undefined {
  return LANGUAGES.find((language) => language.code.toLowerCase() === code.toLowerCase());
}

export function normalizeLanguage(raw: string): string | null {
  const clean = raw.trim().replace(/_/g, "-").toLowerCase();
  if (!clean || !/^[a-z]{2,3}(-[a-z]{2,4})?$/.test(clean)) return null;
  const exact = getLanguage(clean);
  if (exact) return exact.code;
  if (clean.startsWith("zh-")) return /tw|hk|mo|hant/.test(clean) ? "zh-TW" : "zh-CN";
  const base = clean.split("-")[0];
  const alias: Record<string, string> = { iw: "he", fil: "tl", nb: "no", nn: "no" };
  return getLanguage(alias[base] || base)?.code ?? null;
}

/** Country-language defaults, with browser preference as a fallback for multilingual countries. */
const countryGroups: Record<string, string> = {
  ar: "DZ MA TN LY EG SD SA AE QA KW BH OM YE IQ SY JO LB PS MR DJ KM EH",
  fr: "FR BE LU MC SN CI CM ML BF NE TD GN BJ TG GA CG CD MG HT RW BI CF GQ",
  es: "ES MX AR CO PE VE CL EC GT CU BO DO HN PY SV NI CR PA UY PR",
  pt: "PT BR AO MZ GW CV ST TL", de: "DE AT LI CH", it: "IT SM VA", nl: "NL SR",
  ru: "RU BY KG TJ TM", tr: "TR", "zh-CN": "CN SG", "zh-TW": "TW HK MO",
  ja: "JP", ko: "KR KP", hi: "IN", bn: "BD", ur: "PK", fa: "IR AF", he: "IL",
  id: "ID", ms: "MY BN", th: "TH", vi: "VN", tl: "PH", pl: "PL", uk: "UA",
  ro: "RO MD", el: "GR CY", cs: "CZ", sk: "SK", hu: "HU", sv: "SE", da: "DK",
  no: "NO", fi: "FI", bg: "BG", sr: "RS ME", hr: "HR", sl: "SI", lt: "LT",
  lv: "LV", et: "EE", sq: "AL XK", mk: "MK", bs: "BA", ka: "GE", hy: "AM",
  az: "AZ", kk: "KZ", uz: "UZ", mn: "MN", ne: "NP", si: "LK", my: "MM",
  km: "KH", lo: "LA", sw: "KE TZ UG", am: "ET", so: "SO", mt: "MT", is: "IS",
  ca: "AD", mg: "MG",
};

const countryToLanguage: Record<string, string> = {};
for (const [language, countries] of Object.entries(countryGroups)) {
  for (const country of countries.split(" ")) countryToLanguage[country] = language;
}
// Countries with English as a pragmatic default; all other unknown countries fall back to browser language.
for (const country of "US GB AU NZ NG GH ZA KE SG PH IE JM TT BB BS FJ PG LR SL GY BZ".split(" ")) {
  if (!countryToLanguage[country]) countryToLanguage[country] = "en";
}

// These countries have multiple widely used languages. The visitor's browser
// preference is more accurate than assuming one national language for everyone.
const MULTILINGUAL_COUNTRIES = new Set(["BE", "CH", "CA", "IN"]);

export function languageForCountry(country: string | null | undefined): string | null {
  if (!country) return null;
  const code = country.trim().toUpperCase();
  if (MULTILINGUAL_COUNTRIES.has(code)) return null;
  return countryToLanguage[code] ?? null;
}

export function countryFromHeaders(headers: Headers): string | null {
  for (const key of ["cf-ipcountry", "x-vercel-ip-country", "cloudfront-viewer-country", "x-country-code", "x-geo-country"]) {
    const value = headers.get(key)?.trim().toUpperCase();
    if (value && /^[A-Z]{2}$/.test(value) && value !== "XX" && value !== "T1") return value;
  }
  return null;
}
