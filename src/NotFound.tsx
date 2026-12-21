import { useHomePath } from "@bizid/cms";
import { cssVars, underlineMask } from "./lib/sketchCss.ts";
import styles from "./components/PageHeader/PageHeader.module.css";

const UNDERLINE = cssVars({ "--underline": underlineMask(8, 5) });

/** The 404: the subpage heading with the way back home. */
export default function NotFound() {
    const home = useHomePath();

    return (
        <header className={styles.header}>
            <div className="container">
                <h1 className={styles.title} style={UNDERLINE}>
                    Nie ma tu <mark>takiej</mark> strony
                </h1>
                <p className={`lead ${styles.lead}`}>Mogła zmienić adres albo zostać usunięta. Wróć na stronę główną albo zajrzyj do oferty.</p>
                <p className={styles.actions}>
                    <a href={home} className="btn btn-deep btn-arrow">
                        Strona główna
                    </a>
                    <a href={`${home.replace(/\/$/, "")}/#oferta`} className="btn btn-bright">
                        Oferta
                    </a>
                </p>
            </div>
        </header>
    );
}
