import { Brand } from "@bizid/cms";
import styles from "./Logo.module.css";

interface Props {
    className?: string;
    size?: "md" | "lg";
}

/**
 * "NieDieta" with the berry after it. The name and the logo are the client's (the panel's Menu screen, by clicking
 * them in the header); the berry shows until a logo is uploaded.
 */
export default function Logo({ className, size = "md" }: Props) {
    return (
        <span className={[styles.logo, styles[size], className].filter(Boolean).join(" ")}>
            <Brand
                nameClassName={styles.word}
                logoClassName={styles.berry}
                fallbackLogo={
                    <img src="/brand/berry-96.webp" srcSet="/brand/berry-96.webp 1x, /brand/berry-192.webp 2x" alt="" width={96} height={96} />
                }
            />
        </span>
    );
}
