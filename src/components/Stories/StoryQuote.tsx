import { useEffect, useId, useRef, useState } from "react";
import { Text, useEditing } from "@bizid/cms";
import styles from "./Stories.module.css";

/**
 * Long opinions start clamped; the toggle only appears when the text actually overflows the clamp. The panel shows
 * the whole text, to edit it.
 */
export default function StoryQuote() {
    const ref = useRef<HTMLQuoteElement>(null);
    const id = useId();
    const editing = useEditing();
    const [open, setOpen] = useState(false);
    const [overflows, setOverflows] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || open || editing) return;
        const measure = () => setOverflows(el.scrollHeight > el.clientHeight + 1);
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return () => observer.disconnect();
    }, [open, editing]);

    return (
        <>
            <blockquote ref={ref} id={id} className={styles.quote} data-open={open || editing || undefined}>
                <Text field="quote" />
            </blockquote>
            {!editing && (overflows || open) && (
                <button type="button" className={styles.more} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
                    {open ? "Zwiń" : "Czytaj dalej"}
                </button>
            )}
        </>
    );
}
