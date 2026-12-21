import { defineTemplate } from "@bizid/cms";

/**
 * Templates: which sections a page has and in which order. The client reorders the unpinned ones, edits them and
 * inserts banners, content sections and requests for advanced sections between them.
 */

export const homeTemplate = defineTemplate({
  id: "home",
  label: "Strona główna",
  sections: [
    { key: "hero", type: "hero", pin: "start" },
    { key: "about", type: "about" },
    { key: "familiar", type: "familiar" },
    { key: "approach", type: "approach" },
    { key: "process", type: "process" },
    { key: "stories", type: "stories" },
    { key: "offer", type: "offer" },
    { key: "avodiet", type: "avodiet" },
    { key: "reels", type: "reels" },
    { key: "faq", type: "faq" },
  ],
});

/** BMI, PPM and CPM: the calculator itself is code, its heading and texts are fields. */
export const calculatorTemplate = defineTemplate({
  id: "calculator",
  label: "Kalkulator",
  sections: [{ key: "calculator", type: "calculator", pin: "start" }],
});

/** A page the client adds: a heading, then their own banners and content sections. */
export const subpageTemplate = defineTemplate({
  id: "subpage",
  label: "Podstrona",
  description: "Nagłówek strony, pod nim sekcje treści i banery.",
  creatable: true,
  sections: [{ key: "header", type: "page-header", pin: "start" }],
});
