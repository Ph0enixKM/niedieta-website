import type { ImageValue, LinkValue } from "@bizid/cms";

export type Feature = { _id: string; text: string };

/** One length of the dietary cooperation. */
export type CooperationVariant = {
    _id: string;
    /** Short label of the length switch on phones, e.g. "3 mies." */
    label: string;
    /** Card title when the lengths are shown side by side, e.g. "3 miesiące współpracy" */
    name: string;
    tagline: string;
    months: number;
    /** E.g. "za 3 miesiące" */
    period: string;
    price: number;
    cta: LinkValue;
    bestseller: boolean;
    features: Feature[];
};

export type Ebook = { _id: string; cover: ImageValue | null; title: string; text: string; price: number; link: LinkValue };

export type OfferValues = {
    cooperationName: string;
    variants: CooperationVariant[];
    appPrice: number;
    ebooks: Ebook[];
};

/**
 * How much cheaper a variant is than paying for the shortest one month by month, in whole percent (0 for the
 * shortest itself, or when the months are not set).
 */
export function cooperationSaving(variant: CooperationVariant, variants: readonly CooperationVariant[]): number {
    const base = [...variants].filter((v) => v.months > 0 && v.price > 0).sort((a, b) => a.months - b.months)[0];
    if (!base || !(variant.months > base.months)) return 0;
    const monthly = base.price / base.months;
    return Math.round((1 - variant.price / (monthly * variant.months)) * 100);
}
