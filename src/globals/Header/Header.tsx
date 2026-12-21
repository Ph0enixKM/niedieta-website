import { useEffect, useRef, useState, type CSSProperties } from "react";
import { defineSection, f, HomeLink, Link, SiteHeader, SiteLink, SiteMenu, Text, useEditing, useGlobal, useMenu, useRoute, useValues } from "@bizid/cms";
import { CloseIcon, MenuIcon, SOCIAL_ICONS } from "../../components/Icons/Icons.tsx";
import Logo from "../../components/Logo/Logo.tsx";
import { cssVars, underlineMask } from "../../lib/sketchCss.ts";
import type { FooterValues } from "../Footer/Footer.tsx";
import styles from "./Header.module.css";

const UNDERLINE = cssVars({ "--underline": underlineMask(3, 6) });

/** The id a menu link scrolls to on this page (`/#oferta` or `#oferta` on the home page), or null. */
function anchorOf(href: string, path: string) {
    const [page, hash] = href.split("#");
    if (!hash || (page && page !== path)) return null;
    return hash;
}

/**
 * The floating header bar: logo, the "Menu główne" from the panel (section links of the home page, e.g. `/#oferta`),
 * the calculator and the consultation button. On the home page the link of the section in view gets a hand-drawn
 * underline. Narrow screens fold the links into a sheet under the bar, with the profiles from the footer.
 */
function HeaderView() {
    const { calculator } = useValues<HeaderValues>();
    const { socials } = useGlobal<FooterValues>("footer");
    const menu = useMenu("main");
    const { path } = useRoute();
    const editing = useEditing();
    const nav = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState<string | null>(null);

    // the section in view, among those the menu links to on this page
    useEffect(() => {
        if (editing) return;
        const ids = menu.map((item) => anchorOf(item.href, path)).filter((id): id is string => Boolean(id));
        const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
        if (!sections.length) return;
        const io = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
            },
            { rootMargin: "-45% 0px -50% 0px" },
        );
        sections.forEach((section) => io.observe(section));
        return () => io.disconnect();
    }, [editing, menu, path]);

    // the menu's own links come from <SiteMenu>: mark the active one on them
    useEffect(() => {
        nav.current?.querySelectorAll<HTMLAnchorElement>("a[href*='#']").forEach((link) => {
            const id = anchorOf(link.getAttribute("href") ?? "", path);
            link.toggleAttribute("data-section-active", id !== null && id === active);
        });
    }, [active, path, menu]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    const close = () => setOpen(false);

    return (
        <SiteHeader className={styles.header} overlay scrolledAfter={12} data-open={open || undefined}>
            <div className={styles.bar}>
                <HomeLink className={styles.brand} aria-label="NieDieta - strona główna" onClick={close}>
                    <Logo />
                </HomeLink>

                <div ref={nav} className={styles.nav} style={UNDERLINE}>
                    <SiteMenu menu="main" label="Nawigacja główna" listClassName={styles.links} linkClassName={styles.link} />
                </div>

                <div className={styles.actions}>
                    <Link field="calculator" className={`btn btn-bright btn-small ${styles.calc}`} />
                    {editing ? (
                        <>
                            <Link field="cta" className={`btn btn-deep btn-small ${styles.cta} ${styles.ctaLong}`} />
                            {/* phones: the shorter label, edited here in the phone preview */}
                            <span className={`btn btn-deep btn-small ${styles.cta} ${styles.ctaShort}`}>
                                <Text field="ctaShort" />
                            </span>
                        </>
                    ) : (
                        <Link field="cta" className={`btn btn-deep btn-small ${styles.cta}`}>
                            <CtaLabel />
                        </Link>
                    )}
                    <button
                        type="button"
                        className={styles.menuButton}
                        aria-expanded={open}
                        aria-controls="menu-mobilne"
                        aria-label={open ? "Zamknij menu" : "Otwórz menu"}
                        onClick={() => setOpen((v) => !v)}
                    >
                        {open ? <CloseIcon /> : <MenuIcon />}
                    </button>
                </div>
            </div>

            <div id="menu-mobilne" className={styles.sheet} hidden={!open}>
                <ul>
                    {menu.map((item, i) => (
                        <li key={item.id} style={{ "--i": i } as CSSProperties}>
                            <SiteLink href={item.href} newTab={item.newTab} onClick={close}>
                                {item.label}
                            </SiteLink>
                        </li>
                    ))}
                    {calculator.href && calculator.label && (
                        <li style={{ "--i": menu.length } as CSSProperties}>
                            <SiteLink href={calculator.href} newTab={calculator.newTab} onClick={close}>
                                {calculator.label}
                            </SiteLink>
                        </li>
                    )}
                </ul>
                <Link field="cta" className="btn btn-deep btn-block" onClick={close} />
                {socials.length > 0 && (
                    <div className={styles.socials}>
                        {socials.map((social) => {
                            const Icon = SOCIAL_ICONS[social.network] ?? SOCIAL_ICONS.instagram;
                            return (
                                <a key={social._id} href={social.profile.href} target="_blank" rel="noopener noreferrer" aria-label={social.profile.label}>
                                    <Icon />
                                </a>
                            );
                        })}
                    </div>
                )}
            </div>
        </SiteHeader>
    );
}

/** The consultation button's label, shortened on phones where the bar is narrow. */
function CtaLabel() {
    const { cta } = useValues<HeaderValues>();
    return (
        <>
            <span className={styles.ctaLong}>{cta.label}</span>
            <Text field="ctaShort" className={styles.ctaShort} />
        </>
    );
}

const fields = {
    calculator: f.link({ label: "Przycisk kalkulatora", default: { label: "Kalkulator", href: "page:calculator" } }),
    cta: f.link({ label: "Przycisk", default: { label: "Umów konsultację", href: "/#oferta" } }),
    ctaShort: f.text({ label: "Przycisk na telefonie", help: "Krótsza wersja napisu na przycisku, na wąskich ekranach.", default: "Umów się" }),
};

type HeaderValues = {
    calculator: { label: string; href: string; newTab?: boolean };
    cta: { label: string; href: string; newTab?: boolean };
    ctaShort: string;
};

export const Header = defineSection({
    type: "header",
    label: "Nagłówek",
    description: "Pływający pasek z logo, menu głównym (pozycje ustawia się na ekranie Menu), kalkulatorem i przyciskiem.",
    fields,
    component: HeaderView,
});
