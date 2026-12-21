import { defineSite } from "@bizid/cms";
import "./src/theme.css";
import Layout from "./src/Layout.tsx";
import NotFound from "./src/NotFound.tsx";
import { Footer } from "./src/globals/Footer/Footer.tsx";
import { Header } from "./src/globals/Header/Header.tsx";
import { Promo } from "./src/globals/Promo.tsx";
import { AboutSection } from "./src/components/About/About.tsx";
import { ApproachSection } from "./src/components/Approach/Approach.tsx";
import { AvodietSection } from "./src/components/Avodiet/Avodiet.tsx";
import { CalculatorSection } from "./src/components/Calculator/Calculator.tsx";
import { FamiliarSection } from "./src/components/Familiar/Familiar.tsx";
import { FaqSection } from "./src/components/Faq/Faq.tsx";
import { HeroSection } from "./src/components/Hero/Hero.tsx";
import { OfferSection } from "./src/components/Offer/Offer.tsx";
import { PageHeaderSection } from "./src/components/PageHeader/PageHeader.tsx";
import { ProcessSection } from "./src/components/Process/Process.tsx";
import { ReelsSection } from "./src/components/Reels/Reels.tsx";
import { StoriesSection } from "./src/components/Stories/Stories.tsx";
import { calculatorTemplate, homeTemplate, subpageTemplate } from "./src/templates.ts";

/**
 * NieDieta: Kinga Sobańska, dietetyczka kliniczna i psychodietetyczka. Ported from the Next.js site: every text,
 * price, photo and link the client changes is a field; the hand-drawn sketches, the 3D berries and the animations
 * stay in code.
 */
export default defineSite({
  name: "NieDieta",
  url: "https://niedieta.pl",
  language: "pl",

  // The palette is code: the client never changes it, the banner offers it. The sections' CSS uses it through the
  // short names in src/theme.css (--berry, --cream…).
  theme: {
    colors: {
      primary: { value: "#292e4c", label: "Jagodowy granat" },
      accent: { value: "#627fa2", label: "Niebieski" },
      sky: { value: "#bfcfd9", label: "Błękit" },
      text: { value: "#1c0f08", label: "Espresso" },
      muted: { value: "#685346", label: "Tekst drugorzędny" },
      background: { value: "#f5f0e4", label: "Krem" },
      surface: { value: "#fcf9f2", label: "Papier" },
    },
    bannerColor: "sky",
    contrast: [
      { text: "primary", background: "sky", label: "Granatowy tekst na błękicie" },
      { text: "primary", background: "background", label: "Granatowy tekst na kremie" },
    ],
    fonts: {
      body: '"Geist", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
      heading: '"Cal Sans", "Garet", "Geist", ui-sans-serif, system-ui, sans-serif',
    },
    // The floating header bar and the gap above it.
    stickyTop: 88,
  },

  sections: [
    HeroSection,
    AboutSection,
    FamiliarSection,
    ApproachSection,
    ProcessSection,
    StoriesSection,
    OfferSection,
    AvodietSection,
    ReelsSection,
    FaqSection,
    CalculatorSection,
    PageHeaderSection,
  ],
  templates: [homeTemplate, calculatorTemplate, subpageTemplate],
  globals: {
    header: { label: "Nagłówek", section: Header },
    footer: { label: "Stopka", section: Footer },
    promo: { label: "Promocje", section: Promo },
  },
  Layout,
  NotFound,

  menus: {
    main: { label: "Menu główne" },
    // "Obserwuj" (the profiles from the footer's fields) and "Kontakt" (the e-mail from Settings → Dane kontaktowe)
    // are the code's: the client renames them and can add links to them.
    footer: {
      label: "Menu w stopce",
      columns: [
        { id: "na-skroty", label: "Na skróty" },
        { id: "obserwuj", label: "Obserwuj" },
        { id: "kontakt", label: "Kontakt" },
      ],
    },
    legal: { label: "Linki pod stopką" },
  },

  contact: { email: "kinganiedieta@gmail.com" },

  // Fonts every page needs before its first paint (the others load when used).
  head: [
    '<link rel="preload" href="/fonts/web/cal-sans.woff2" as="font" type="font/woff2" crossorigin>',
    '<link rel="preload" href="/fonts/web/geist-variable.woff2" as="font" type="font/woff2" crossorigin>',
    '<link rel="preload" href="/fonts/web/kinga.woff2" as="font" type="font/woff2" crossorigin>',
    // Scroll reveals hide content only once JS is known to run, and never in the panel (/admin), which shows
    // every section in its final state.
    "<script>if(!location.pathname.startsWith('/admin'))document.documentElement.classList.add('js')</script>",
  ].join(""),

  advancedSections: [
    { id: "formularz", label: "Formularz kontaktowy", description: "Formularz z pytaniem do Kingi, wysyłany na e-mail." },
    { id: "kalendarz", label: "Zapisy na konsultację", description: "Kalendarz wolnych terminów na konsultację online." },
    { id: "newsletter", label: "Zapis do newslettera", description: "Pole na e-mail z zapisem do listy mailingowej." },
  ],

  // The policy is in the Naffy store, where the purchases happen.
  cookies: { privacyPolicy: "https://www.naffy.io/niedieta/privacy" },
});
