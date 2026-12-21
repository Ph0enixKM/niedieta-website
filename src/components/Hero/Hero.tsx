import { defineSection, f, Image, Link, List, RichText, Text, useValues, type ImageValue } from "@bizid/cms";
import { cssVars, underlineMask } from "../../lib/sketchCss.ts";
import styles from "./Hero.module.css";

/** The photo the site shipped with, in two sizes: the smaller one is enough for phones and narrower windows. */
const DEFAULT_PHOTO = "/hero-full.webp";
const DEFAULT_SRCSET = "/hero.webp 1125w, /hero-full.webp 2304w";

const UNDERLINE = cssVars({ "--underline": underlineMask(4, 5) });

/**
 * The opening: Kinga's photo full-bleed on the left (faded into the page along a curve), the title on the right.
 * Words marked in the title are written in her hand, one after another; the first line's also gets a hand-drawn
 * underline.
 */
function HeroView() {
    const { photo } = useValues<{ photo: ImageValue | null }>();
    const responsive = photo?.src === DEFAULT_PHOTO ? { srcSet: DEFAULT_SRCSET } : {};

    return (
        <section className={styles.hero} id="start">
            <figure className={styles.photo}>
                <Image
                    field="photo"
                    loading="eager"
                    fetchPriority="high"
                    sizes="(min-width: 1920px) 1152px, (min-width: 901px) 60vw, 100vw"
                    {...responsive}
                />
            </figure>

            <div className={styles.inner}>
                <List field="title" as="h1" itemAs="span" className={styles.title} itemClassName={styles.row}>
                    {() => <RichText field="text" inline className={styles.line} style={UNDERLINE} />}
                </List>

                <div className={styles.copy}>
                    <Text field="lead" as="p" className={`lead ${styles.lead}`} />

                    <div className={styles.ctas}>
                        <Link field="cta" className="btn btn-deep btn-arrow" />
                    </div>
                </div>
            </div>
        </section>
    );
}

export const HeroSection = defineSection({
    type: "hero",
    label: "Powitanie",
    description: "Zdjęcie Kingi, duży tytuł, opis i przycisk.",
    fields: {
        photo: f.image({
            label: "Zdjęcie",
            help: "Pionowe zdjęcie; na szerokim ekranie widać jego lewą część, wtopioną w tło.",
            default: { src: DEFAULT_PHOTO, alt: "Kinga Sobańska siedzi na podłodze przy sofie, z kubkiem kawy w dłoniach", width: 2304, height: 4096 },
        }),
        title: f.list({
            label: "Wiersze tytułu",
            min: 1,
            max: 3,
            item: {
                text: f.richText({
                    label: "Wiersz",
                    inline: true,
                    tools: ["accent"],
                    help: "Wyróżnione słowa pisze odręczne pismo Kingi.",
                    default: "Nowy <mark>wiersz</mark>",
                }),
            },
            default: [{ text: "Jedz <mark>jak lubisz</mark>" }, { text: "i czuj się <mark>dobrze</mark>" }],
        }),
        lead: f.text({
            label: "Opis",
            multiline: true,
            default:
                "Pomogę Ci lepiej poczuć się w swojej skórze - małymi krokami, z uwzględnieniem Twojego zdrowia i bez zaczynania od nowa w każdy poniedziałek.",
        }),
        cta: f.link({ label: "Przycisk", default: { label: "Umów konsultację", href: "/#oferta" } }),
    },
    component: HeroView,
});
