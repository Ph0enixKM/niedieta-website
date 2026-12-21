import { useState, type CSSProperties } from "react";
import { Link, List, SiteLink, Text, useValues } from "@bizid/cms";
import BerrySlot from "../Berry/BerrySlot.tsx";
import { CheckIcon } from "../Icons/Icons.tsx";
import Price from "../Price/Price.tsx";
import { cooperationSaving, type CooperationVariant, type OfferValues } from "./types.ts";
import styles from "./Offer.module.css";

function SavingTag({ variant, variants }: { variant: CooperationVariant; variants: readonly CooperationVariant[] }) {
    const saving = cooperationSaving(variant, variants);
    if (saving <= 0) return null;
    return (
        <span className={styles.saving} title={`${saving}% taniej niż ${variant.months} × 1 miesiąc`}>
            -{saving}%
        </span>
    );
}

/**
 * One length of the cooperation, shown side by side with the others on wider screens (and always in the panel,
 * where it is edited). Rendered inside `<List field="variants">`, so its fields are the variant's; `variants` are
 * all of them, for the saving. The bestseller is featured.
 */
export function CooperationLengthCard({ variant, variants }: { variant: CooperationVariant; variants: readonly CooperationVariant[] }) {
    const featured = Boolean(variant.bestseller);
    const id = `oferta-${variant._id}`;

    return (
        <article className={`${styles.card} ${featured ? styles.featured : ""}`} data-berry-host={featured ? "" : undefined} aria-labelledby={id}>
            {featured && <BerrySlot kind="offer" className={styles.topper} />}
            {featured && <span className={styles.ribbon}>Bestseller</span>}
            <Text field="name" as="h3" id={id} className={styles.name} />
            <Text field="tagline" as="p" className={styles.tagline} />
            <Price amount={variant.price} period={<Text field="period" />} tag={<SavingTag variant={variant} variants={variants} />} className={styles.price} />
            <List field="features" as="ul" itemAs="li" className={styles.features}>
                {() => (
                    <>
                        <CheckIcon />
                        <Text field="text" />
                    </>
                )}
            </List>
            <Link field="cta" className={`btn ${featured ? "btn-bright" : "btn-deep"} btn-block btn-arrow-out ${styles.cta}`} />
        </article>
    );
}

/**
 * All lengths in one card with a length switch - for phones, where the cards would not fit side by side. The
 * variants' texts are edited on their own cards (the panel shows those on phones too), so here they are plain.
 */
export default function CooperationCard() {
    const { variants } = useValues<OfferValues>();
    const [index, setIndex] = useState(0);
    const variant = variants[Math.min(index, variants.length - 1)];
    if (!variant) return null;

    return (
        <article className={`${styles.card} ${styles.featured}`} data-berry-host="" aria-labelledby="oferta-wspolpraca">
            <BerrySlot kind="offer" className={styles.topper} />
            <Text field="cooperationName" as="h3" id="oferta-wspolpraca" className={styles.name} />
            <Text field="cooperationTagline" as="p" className={styles.tagline} />

            <div className={styles.lengths} role="radiogroup" aria-label="Długość współpracy" data-cms-interactive="">
                {variants.map((option, i) => (
                    <button
                        key={option._id}
                        type="button"
                        role="radio"
                        aria-checked={option === variant}
                        className={styles.length}
                        onClick={() => setIndex(i)}
                    >
                        {option.label}
                        {option.bestseller && <span className={styles.badge}>Bestseller</span>}
                    </button>
                ))}
            </div>

            <Price
                amount={variant.price}
                period={variant.period}
                tag={<SavingTag variant={variant} variants={variants} />}
                className={styles.price}
            />
            <ul className={styles.features} key={variant._id}>
                {variant.features.map((feature, i) => (
                    <li key={feature._id} style={{ "--i": i } as CSSProperties}>
                        <CheckIcon />
                        {feature.text}
                    </li>
                ))}
            </ul>
            {variant.cta.href && (
                <SiteLink href={variant.cta.href} newTab={variant.cta.newTab} className={`btn btn-bright btn-block btn-arrow-out ${styles.cta}`}>
                    {variant.cta.label}
                </SiteLink>
            )}
        </article>
    );
}
