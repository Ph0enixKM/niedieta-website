import type { CSSProperties } from "react";
import { defineSection, f, Link, List, Text } from "@bizid/cms";
import ReelEmbed, { reelId } from "./ReelEmbed.tsx";
import styles from "./Reels.module.css";

type Reel = { reel: string; title: string };

/** Kinga's reels from Instagram, each in Instagram's own player, loaded as it nears the screen. */
function ReelsView() {
    return (
        <section className={styles.reels} id="rolki" aria-labelledby="rolki-title">
            <div className={`container ${styles.inner}`}>
                <header className={styles.header}>
                    <div data-reveal="">
                        <Text field="title" as="h2" id="rolki-title" className="h2" />
                        <Text field="sub" as="p" className={styles.sub} />
                    </div>
                    <Link field="follow" className={`btn btn-bright btn-arrow-out ${styles.follow}`} data-reveal="" />
                </header>

                <List<Reel> field="reels" as="ul" itemAs="li" className={styles.list} itemClassName={styles.item}>
                    {(reel, i) => (
                        <div data-reveal="" style={{ "--d": 60 + i * 80 } as CSSProperties}>
                            {reel.reel ? <ReelEmbed id={reelId(reel.reel)} title={reel.title} /> : <div className={styles.frame} />}
                        </div>
                    )}
                </List>
            </div>
        </section>
    );
}

export const ReelsSection = defineSection({
    type: "reels",
    label: "Rolki z Instagrama",
    description: "Rolki z Instagrama w odtwarzaczu Instagrama. Rolkę zmienia się w Szczegółach: link do rolki albo jej kod.",
    fields: {
        title: f.text({ label: "Tytuł", default: "Zajrzyj na moje social media..." }),
        sub: f.text({ label: "Podtytuł", default: "...gdzie dzielę się dietetycznymi inspiracjami i moją wiedzą na bieżąco" }),
        follow: f.link({ label: "Przycisk", default: { label: "Obserwuj @nie.dieta", href: "https://www.instagram.com/nie.dieta/", newTab: true } }),
        reels: f.list({
            label: "Rolki",
            min: 1,
            max: 6,
            item: {
                reel: f.text({ label: "Rolka", help: "Link do rolki na Instagramie (np. https://www.instagram.com/reel/DcJYwdxscun/) albo sam jej kod." }),
                title: f.text({ label: "O czym jest", help: "Dla czytników ekranu, na stronie niewidoczne." }),
            },
            default: [
                { reel: "DcJYwdxscun", title: "Krem z pieczonych czerwonych warzyw" },
                { reel: "Ddn_QL0o7MU", title: "Food marketing okiem dietetyczki" },
                { reel: "Dd4HeHAoeC0", title: "Co jem w ciągu dnia jako dietetyczka" },
            ],
        }),
    },
    component: ReelsView,
});
