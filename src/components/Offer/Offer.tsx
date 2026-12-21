import type { CSSProperties } from "react";
import { defineSection, f, Image, Link, List, RichText, SiteLink, Text, useEditing, useValues } from "@bizid/cms";
import Price from "../Price/Price.tsx";
import CooperationCard, { CooperationLengthCard } from "./CooperationCard.tsx";
import type { CooperationVariant, Ebook, OfferValues } from "./types.ts";
import styles from "./Offer.module.css";

// The offer mirrors the products in the Naffy store (https://www.naffy.io/niedieta): keep prices in sync with it.
const NAFFY = "https://www.naffy.io/niedieta";

/**
 * Columns of the cards side by side: up to 3 in a row; 4 make two rows of 2, 5 and 6 two rows of 3 (the 5th row
 * centred in CSS). The client adds and removes the cards (`variants`).
 */
const columnsFor = (count: number) => (count === 4 ? 2 : Math.max(1, Math.min(count, 3)));

/**
 * "Wybierz wsparcie": the cooperation cards side by side (one card with a length switch on phones) and the
 * e-books laid out on an oak board. Prices drop on the days of a promotion (Price).
 */
function OfferView() {
    const { variants } = useValues<OfferValues>();
    const editing = useEditing();
    const columns = columnsFor(variants.length);

    return (
        <section
            className={styles.offer}
            id="oferta"
            aria-labelledby="oferta-title"
            data-editing={editing || undefined}
            data-variants={variants.length}
            style={{ "--variants": variants.length, "--columns": columns, "--tracks": columns * 2, "--switch": Math.min(variants.length, 3) } as CSSProperties}
        >
            <div className="container">
                <header className={styles.header}>
                    <RichText field="title" as="h2" inline id="oferta-title" className={`h2 ${styles.title}`} data-reveal="" style={{ "--d": 80 } as CSSProperties} />
                    <Text field="sub" as="p" className={styles.sub} data-reveal="" style={{ "--d": 160 } as CSSProperties} />
                </header>

                {/* wide screens: the lengths side by side; phones: one card with a length switch */}
                <List<CooperationVariant> field="variants" as="div" itemAs="div" className={`${styles.cards} ${styles.trio}`}>
                    {(variant, i) => (
                        <div className={styles.reveal} data-reveal="" style={{ "--d": 100 + i * 120 } as CSSProperties}>
                            <CooperationLengthCard variant={variant} variants={variants} />
                        </div>
                    )}
                </List>
                <div className={`${styles.cards} ${styles.switch}`}>
                    <div className={styles.reveal} data-reveal="" style={{ "--d": 100 } as CSSProperties}>
                        <CooperationCard />
                    </div>
                </div>

                <div className={styles.shelf} data-reveal="">
                    <div className={styles.shelfIntro} data-reveal="" style={{ "--d": 120 } as CSSProperties}>
                        <Text field="shelfTitle" as="h3" className={styles.shelfTitle} />
                        <Text field="shelfText" as="p" />
                    </div>
                    <List<Ebook> field="ebooks" as="ul" itemAs="li" className={styles.books}>
                        {(book, i) => (
                            <div className={styles.book} data-reveal="" style={{ "--d": 80 + i * 140 } as CSSProperties}>
                                {editing || !book.link.href ? (
                                    <span className={styles.cover}>
                                        <Image field="cover" sizes="120px" />
                                    </span>
                                ) : (
                                    <SiteLink href={book.link.href} newTab={book.link.newTab} className={styles.cover} aria-label={`${book.title} - zobacz e-book`}>
                                        <Image field="cover" sizes="120px" />
                                    </SiteLink>
                                )}
                                <div className={styles.bookBody}>
                                    <Text field="title" as="h4" />
                                    <Text field="text" as="p" />
                                    <div className={styles.bookFoot}>
                                        <Price amount={book.price} rounding="cents" size="sm" />
                                        <Link field="link" className="btn btn-bright btn-small" />
                                    </div>
                                </div>
                            </div>
                        )}
                    </List>
                </div>
            </div>
        </section>
    );
}

const COOPERATION_START = "50-minutowa konsultacja online: cele, wyniki i nawyki";
const MEAL_PLAN = "Indywidualny 7-dniowy jadłospis, jeśli go potrzebujesz - w ciągu 3 dni roboczych";
const MEAL_PLAN_UPDATED = "Indywidualny 7-dniowy jadłospis, jeśli go potrzebujesz - aktualizowany co 31\u00a0dni";
// Longer cooperations can be paid through Klarna at checkout in Naffy.
const KLARNA = "Płatność w 3 ratach lub odroczona o 30\u00a0dni (Klarna)";
const SHARED = [
    "Dopasowany plan suplementacji",
    "Aplikacja z bazą przepisów, licznikiem kalorii i makro oraz wymianą posiłków i produktów",
    "Możliwość dodawania własnych przepisów i posiłków",
    "Czat ze mną w aplikacji - odpowiadam w ciągu 24\u00a0godzin",
];
const features = (...texts: string[]) => texts.map((text, i) => ({ _id: `f${i + 1}`, text }));
const start = (href: string) => ({ label: "Zaczynam współpracę", href });

export const OfferSection = defineSection({
    type: "offer",
    label: "Oferta",
    description: "Karty współpracy (można dodawać i usuwać) i e-booki. Ceny zmienia się w Szczegółach kart.",
    fields: {
        title: f.richText({
            label: "Tytuł",
            inline: true,
            tools: ["accent"],
            help: "Wyróżnienie pisze się odręcznie, na niebieskim tle.",
            default: "Wybierz wsparcie, którego <mark>teraz</mark> potrzebujesz",
        }),
        sub: f.text({ label: "Podtytuł", default: "Wszystkie spotkania odbywają się online - wystarczy telefon lub komputer." }),

        cooperationName: f.text({ label: "Współpraca: nazwa (telefon)", help: "Tytuł karty z przełącznikiem długości na telefonie.", default: "Współpraca dietetyczna" }),
        cooperationTagline: f.text({
            label: "Współpraca: opis (telefon)",
            multiline: true,
            default: "Konkretny plan dopasowany do Twojej codzienności i wsparcie w budowaniu zmian, które zostają na dłużej.",
        }),
        variants: f.list({
            label: "Oferty",
            min: 1,
            max: 6,
            item: {
                label: f.text({ label: "Napis na przełączniku (telefon)", default: "1 mies." }),
                name: f.text({ label: "Nazwa", default: "Współpraca" }),
                tagline: f.text({ label: "Opis", multiline: true }),
                months: f.number({ label: "Liczba miesięcy", help: "Do wyliczenia oszczędności względem najkrótszego wariantu.", min: 1, max: 24, step: 1, default: 1 }),
                period: f.text({ label: "Okres", default: "za 1 miesiąc" }),
                price: f.number({ label: "Cena (zł)", min: 0, step: 1, default: 0 }),
                cta: f.link({ label: "Przycisk", default: start(NAFFY) }),
                bestseller: f.boolean({ label: "Bestseller (wyróżniona karta z jagodą)", default: false }),
                features: f.list({ label: "Co zawiera", item: { text: f.text({ label: "Punkt", default: "Nowy punkt" }) } }),
            },
            default: [
                {
                    label: "1 mies.",
                    name: "1 miesiąc współpracy",
                    tagline: "Gdy chcesz dobrze zacząć i dostać konkretny plan na start.",
                    months: 1,
                    period: "za 1 miesiąc",
                    price: 299,
                    cta: start(`${NAFFY}/1-miesiac-kem`),
                    bestseller: false,
                    features: features(COOPERATION_START, MEAL_PLAN, ...SHARED),
                },
                {
                    label: "3 mies.",
                    name: "3 miesiące współpracy",
                    tagline: "Czas, by zmiany weszły w nawyk - z regularnymi konsultacjami kontrolnymi.",
                    months: 3,
                    period: "za 3 miesiące",
                    price: 849,
                    cta: start(`${NAFFY}/3-miesiace-mvx`),
                    bestseller: true,
                    features: features(COOPERATION_START, "2 konsultacje kontrolne: postępy, sukcesy i trudności", MEAL_PLAN_UPDATED, ...SHARED, KLARNA),
                },
                {
                    label: "6 mies.",
                    name: "6 miesięcy współpracy",
                    tagline: "Dla trwałej zmiany nawyków - krok po kroku, bez zgadywania, kiedy i co zmieniać.",
                    months: 6,
                    period: "za 6 miesięcy",
                    price: 1525,
                    cta: start(`${NAFFY}/6-miesiecy-1vi`),
                    bestseller: false,
                    features: features(COOPERATION_START, "5 konsultacji kontrolnych: postępy, sukcesy i trudności", MEAL_PLAN_UPDATED, ...SHARED, KLARNA),
                },
            ],
        }),

        shelfTitle: f.text({ label: "E-booki: tytuł", default: "E-booki" }),
        shelfText: f.text({ label: "E-booki: opis", default: "Przepisy, które ułatwiają codzienność - do pobrania od razu." }),
        ebooks: f.list({
            label: "E-booki",
            max: 4,
            item: {
                cover: f.image({ label: "Okładka", decorative: true }),
                title: f.text({ label: "Tytuł", default: "Nowy e-book." }),
                text: f.text({ label: "Opis", multiline: true }),
                price: f.number({ label: "Cena (zł)", help: "0: „Za darmo”.", min: 0, step: 0.01, default: 0 }),
                link: f.link({ label: "Przycisk", default: { label: "Kupuję", href: NAFFY } }),
            },
            default: [
                {
                    cover: { src: "/items/sniadania.jpeg", alt: "", width: 905, height: 1280 },
                    title: "Śniadania.",
                    text: "Zdrowe, pyszne i szybkie śniadania, które umilą poranki i dodadzą Ci energii.",
                    price: 39,
                    link: { label: "Kupuję", href: `${NAFFY}/sniadania-14o` },
                },
                {
                    cover: { src: "/items/bajgle.jpeg", alt: "", width: 905, height: 1280 },
                    title: "Bajgle.",
                    text: "Proste i zdrowe przepisy na szybkie śniadania.",
                    price: 0,
                    link: { label: "Pobieram za darmo", href: `${NAFFY}/bajgle-dSd` },
                },
            ],
        }),
    },
    component: OfferView,
});
