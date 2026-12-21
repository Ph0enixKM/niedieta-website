import { useState } from "react";
import { defineSection, f, Link, List, SiteLink, Text, useEdit, useValues } from "@bizid/cms";
import { ArrowRight, CloseIcon } from "../components/Icons/Icons.tsx";
import { usePromotion, type Promotion, type PromoValues } from "../lib/promo.ts";
import styles from "./Promo.module.css";

/**
 * The promotion bar at the bottom of the screen and the discounted prices in the offer (Price), while a promotion
 * from the list runs. Pages are rendered ahead of time, so the bar and the prices change in the browser on the
 * promotion's days. In the panel: the list of promotions to edit, under the footer.
 */
function PromoView() {
    const edit = useEdit();
    const { message, link } = useValues<PromoValues>();
    const promotion = usePromotion();
    const [closed, setClosed] = useState(false);

    if (edit) return <PromoEditor />;
    if (!promotion || closed) return null;

    return (
        <div className={styles.banner} role="status">
            <SiteLink href={link.href || "/#oferta"} className={styles.link}>
                <span className={styles.tag}>{promotion.label}</span>
                <span>
                    {message} <b>{promotion.discount}% taniej</b>
                </span>
                <ArrowRight className={styles.arrow} />
            </SiteLink>
            <button type="button" className={styles.close} aria-label="Zamknij informację o promocji" onClick={() => setClosed(true)}>
                <CloseIcon />
            </button>
        </div>
    );
}

/** What the client edits: the bar's text and link, and the promotions with their days and discount (in Szczegóły). */
function PromoEditor() {
    return (
        <div className={styles.editor}>
            <p className={styles.editorTitle}>Promocje</p>
            <p className={styles.editorHelp}>
                W dniach promocji na dole strony pojawia się pasek, a ceny w ofercie są obniżone o rabat. Daty i rabat ustawisz w Szczegółach
                promocji: RRRR-MM-DD (jednorazowo) albo MM-DD (co roku).
            </p>
            <div className={`${styles.banner} ${styles.preview}`}>
                <span className={styles.link}>
                    <span className={styles.tag}>Promocja</span>
                    <span>
                        <Text field="message" /> <b>-X% taniej</b>
                    </span>
                    <Link field="link" className={styles.editorLink} />
                </span>
            </div>
            <List<Promotion> field="promotions" as="ul" itemAs="li" className={styles.list}>
                {(promotion) => (
                    <>
                        <Text field="label" as="strong" />
                        <span>
                            {promotion.from || "?"} - {promotion.to || "?"}, rabat {promotion.discount}%
                        </span>
                    </>
                )}
            </List>
        </div>
    );
}

export const Promo = defineSection({
    type: "promo",
    label: "Promocje",
    description: "Pasek promocji na dole strony i obniżone ceny w ofercie w wybrane dni.",
    fields: {
        message: f.text({ label: "Tekst paska", default: "Cała oferta i nasze produkty" }),
        link: f.link({ label: "Link paska", default: { label: "Zobacz ofertę", href: "/#oferta" } }),
        promotions: f.list({
            label: "Promocje",
            item: {
                label: f.text({ label: "Nazwa", default: "Promocja" }),
                discount: f.number({ label: "Rabat (%)", min: 1, max: 90, step: 1, default: 20 }),
                from: f.text({ label: "Od", help: "RRRR-MM-DD (jednorazowo) albo MM-DD (co roku), np. 11-15.", default: "11-15" }),
                to: f.text({ label: "Do (włącznie)", help: "RRRR-MM-DD albo MM-DD, np. 12-24.", default: "12-24" }),
            },
            default: [{ label: "Black Weeks", discount: 30, from: "11-15", to: "12-24" }],
        }),
    },
    component: PromoView,
});
