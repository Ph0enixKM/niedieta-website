/** A promotion from the "Promocje" global section: the whole offer `discount`% cheaper between two days. */
export type Promotion = { _id: string; label: string; discount: number; from: string; to: string };

export type PromoValues = { message: string; link: { label: string; href: string }; promotions: Promotion[] };

const FULL = /^(\d{4})-(\d{2})-(\d{2})$/;
const YEARLY = /^(\d{2})-(\d{2})$/;

/** `YYYY-MM-DD` (once) or `MM-DD` (every year) as a comparable day number in `year`, or null if it is neither. */
function dayOf(value: string, year: number): number | null {
    const full = FULL.exec(value.trim());
    if (full) return Number(full[1]) * 10000 + Number(full[2]) * 100 + Number(full[3]);
    const yearly = YEARLY.exec(value.trim());
    if (yearly) return year * 10000 + Number(yearly[1]) * 100 + Number(yearly[2]);
    return null;
}

/** The promotion on `today` (both days inclusive; a yearly one may run over New Year), or null. */
export function activePromotion(promotions: readonly Promotion[], today: Date): Promotion | null {
    const year = today.getFullYear();
    const now = year * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    for (const promotion of promotions) {
        if (!(promotion.discount > 0)) continue;
        const from = dayOf(promotion.from, year);
        const to = dayOf(promotion.to, year);
        if (from === null || to === null) continue;
        const inside = from <= to ? now >= from && now <= to : now >= from || now <= to;
        if (inside) return promotion;
    }
    return null;
}
