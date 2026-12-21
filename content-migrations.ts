import { defineMigrations, removeField } from "@bizid/cms/migrations";

/**
 * Content migrations: how this site's code changes reach what the client
 * already published. When `npm run dev`, `npm run check` or the build says the
 * code no longer matches the client's content, either change the code back or
 * add a migration here. Never edit or remove one that has been deployed.
 *
 *   { id: "2027-01-10-hero-lead", description: "Hero: lead → text", steps: [renameField("hero", "lead", "text")] },
 */
export default defineMigrations([
  {
    id: "2026-12-21-offer-remove-app",
    description: "Oferta: usunięta karta NieDieta w Apce (49 zł)",
    steps: ["appName", "appTagline", "appPrice", "appPeriod", "appFeatures", "trialLabel", "trialLinks", "appCta"].map((field) => removeField("offer", field)),
  },
]);
