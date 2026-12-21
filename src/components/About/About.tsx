import type { CSSProperties } from "react";
import { defineSection, f, Image, RichText, Text } from "@bizid/cms";
import { HandArrow, SketchRing } from "../Sketch/Sketch.tsx";
import styles from "./About.module.css";

/**
 * "Cześć, jestem Kinga!": her photo (an avatar on phones) with a hand-drawn arrow to the text. Her qualifications
 * are the marked words of the first paragraph, underlined like a note in the margin; linked, they open the diploma.
 */
function AboutView() {
    return (
        <section className={styles.about} id="o-mnie" aria-labelledby="o-mnie-title">
            <div className={`container ${styles.inner}`}>
                <div className={styles.greeting} data-reveal="right">
                    <Image field="photo" className={styles.photo} sizes="(min-width: 1240px) 472px, (min-width: 901px) 38vw, min(92vw, 520px)" />
                    <div className={styles.avatar}>
                        <Image field="avatar" sizes="clamp(112px, 12vw, 150px)" />
                        <SketchRing className={styles.avatarRing} seed={12} strokeWidth={2.2} delay={300} />
                    </div>
                    <Text field="hello" as="h2" id="o-mnie-title" className={styles.hello} />
                    <HandArrow className={styles.arrow} delay={900} />
                </div>

                <div className={styles.text}>
                    <RichText field="intro" as="p" inline className={styles.big} data-reveal="" style={{ "--d": 100 } as CSSProperties} />
                    <RichText field="belief" as="p" inline className={`marked ${styles.small}`} data-reveal="" style={{ "--d": 220 } as CSSProperties} />
                </div>
            </div>
        </section>
    );
}

export const AboutSection = defineSection({
    type: "about",
    label: "O mnie",
    description: "Zdjęcie Kingi, powitanie i kilka zdań o niej.",
    fields: {
        photo: f.image({
            label: "Zdjęcie",
            default: { src: "/kinga-about.webp", alt: "Kinga Sobańska przy kuchennym blacie, z miską owsianki w dłoniach", width: 1200, height: 1500 },
        }),
        avatar: f.image({
            label: "Zdjęcie na telefonie",
            help: "Kwadratowe, pokazywane w kółku zamiast dużego zdjęcia na wąskich ekranach.",
            default: { src: "/brand/kinga-about-avatar.webp", alt: "Kinga Sobańska", width: 400, height: 400 },
        }),
        hello: f.text({ label: "Powitanie", default: "Cześć, jestem Kinga!" }),
        intro: f.richText({
            label: "O mnie",
            inline: true,
            tools: ["accent", "link", "bold"],
            help: "Wyróżnij kwalifikacje; z linkiem do skanu dyplomu otworzą go.",
            default:
                "Jestem <mark>magistrem dietetyki klinicznej</mark> oraz <mark>psychodietetyczką</mark>. Na co dzień pomagam kobietom wdrażać zmiany żywieniowe, aby lepiej czuły się w swojej skórze, uwzględniając ich zdrowie.",
        }),
        belief: f.richText({
            label: "Dopowiedzenie",
            inline: true,
            tools: ["accent"],
            help: "Wyróżnienie dostaje niebieski zakreślacz.",
            default: "Wierzę w <mark>małe kroki</mark>, które prowadzą do trwałej zmiany i zauważalnych efektów.",
        }),
    },
    component: AboutView,
});
