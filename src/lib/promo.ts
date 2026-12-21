import { useEffect, useState } from "react";
import { useEditing, useGlobal } from "@bizid/cms";
import { activePromotion, type Promotion, type PromoValues } from "./promotions.ts";

export type { Promotion, PromoValues };

/**
 * The promotion running today. Pages are rendered ahead of time, so the date is read after mount: otherwise the
 * day of the build (or of the Worker's render) would decide which prices are shown. Never in the panel, where the
 * client edits the regular prices.
 */
export function usePromotion(): Promotion | null {
    const { promotions } = useGlobal<PromoValues>("promo");
    const editing = useEditing();
    const [promotion, setPromotion] = useState<Promotion | null>(null);

    useEffect(() => {
        setPromotion(editing ? null : activePromotion(promotions, new Date()));
    }, [promotions, editing]);

    return promotion;
}
