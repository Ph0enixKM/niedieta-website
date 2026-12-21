import {
    Contact,
    CookieSettingsButton,
    defineSection,
    f,
    HomeLink,
    Link,
    List,
    PoweredByBizID,
    RichText,
    SiteMenu,
    SiteMenuColumns,
    Text,
    useCms,
    useEditing,
    type LinkValue,
} from "@bizid/cms";
import { MailIcon, SOCIAL_ICONS, SOCIAL_NETWORKS, type SocialNetwork } from "../../components/Icons/Icons.tsx";
import Logo from "../../components/Logo/Logo.tsx";
import { RoughEdgeMask } from "../../components/Sketch/Sketch.tsx";
import styles from "./Footer.module.css";

/** Pages that end without the closing call to action (the calculator has its own). */
const NO_CTA_TEMPLATES = new Set(["calculator"]);

export type Social = { _id: string; network: SocialNetwork; profile: LinkValue; handle: string };

export type FooterValues = { socials: Social[] };

/** One profile: the network's icon, its name and the handle. In the panel the name (a link) and handle are edited in place. */
function SocialItem({ social }: { social: Social }) {
    const editing = useEditing();
    const Icon = SOCIAL_ICONS[social.network] ?? SOCIAL_ICONS.instagram;
    const icon = (
        <span className={styles.socialIcon}>
            <Icon />
        </span>
    );

    if (editing) {
        return (
            <span className={styles.social}>
                {icon}
                <span>
                    <Link field="profile" />
                    <Text field="handle" as="small" />
                </span>
            </span>
        );
    }

    return (
        <Link field="profile" className={styles.social}>
            {icon}
            <span>
                {social.profile.label}
                {social.handle && <small>{social.handle}</small>}
            </span>
        </Link>
    );
}

/**
 * The footer, on blue: the closing call to action (not on the calculator), the logo with a line about Kinga, the
 * "Menu w stopce" columns from the panel (with the profiles in "Obserwuj" and the e-mail from Settings in
 * "Kontakt"), and the legal line with "Linki pod stopką".
 */
function FooterView() {
    const { model } = useCms();
    const route = model.route;
    const template = route.kind === "page" ? model.content.pages.find((page) => page.id === route.pageId)?.template : undefined;
    const cta = !template || !NO_CTA_TEMPLATES.has(template);

    return (
        <footer className={styles.footer}>
            <RoughEdgeMask className={styles.edge} seed={14} />
            <div className={styles.body}>
                <div className="container">
                    {cta && (
                        <div className={styles.cta}>
                            <RichText field="ctaTitle" as="h2" inline className={styles.ctaTitle} data-reveal="" />
                            <div className={styles.ctaButtons} data-reveal="">
                                <Link field="ctaButton" className="btn btn-deep btn-arrow" />
                                <Contact kind="email" className="btn btn-bright">
                                    <MailIcon />
                                    <Text field="mailLabel" />
                                </Contact>
                            </div>
                        </div>
                    )}

                    <div className={cta ? styles.grid : `${styles.grid} ${styles.bare}`}>
                        <div className={styles.brand}>
                            <HomeLink aria-label="NieDieta - strona główna">
                                <Logo size="lg" />
                            </HomeLink>
                            <Text field="about" as="p" />
                        </div>

                        <SiteMenuColumns
                            menu="footer"
                            label="Na skróty"
                            titleAs="h3"
                            className={styles.columns}
                            titleClassName={styles.colTitle}
                            listClassName={styles.links}
                            extras={{
                                obserwuj: (
                                    <li className={styles.socialsItem}>
                                        <List<Social> field="socials" as="ul" itemAs="li" className={styles.socials}>
                                            {(social) => <SocialItem social={social} />}
                                        </List>
                                    </li>
                                ),
                                kontakt: (
                                    <li>
                                        <Contact kind="email" className={styles.mail} />
                                        <Text field="contactNote" as="p" className={styles.small} />
                                    </li>
                                ),
                            }}
                        />
                    </div>

                    <div className={styles.legal}>
                        <Text field="copyright" />
                        <span className={styles.legalLinks}>
                            <SiteMenu menu="legal" listClassName={styles.legalMenu} />
                            <CookieSettingsButton className={styles.linkButton} />
                            <PoweredByBizID />
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export const Footer = defineSection({
    type: "footer",
    label: "Stopka",
    description: "Zachęta na końcu strony, logo z opisem, kolumny linków (ekran Menu), profile i e-mail (Ustawienia → Dane kontaktowe).",
    fields: {
        ctaTitle: f.richText({
            label: "Zachęta",
            inline: true,
            tools: ["accent"],
            help: "Wyróżnienie pisze się odręcznym pismem Kingi.",
            default: "Zrób pierwszy <mark>mały krok</mark>.",
        }),
        ctaButton: f.link({ label: "Przycisk zachęty", default: { label: "Umów konsultację", href: "/#oferta" } }),
        mailLabel: f.text({ label: "Napis na przycisku e-mail", default: "Napisz do mnie" }),
        about: f.text({
            label: "Opis pod logo",
            multiline: true,
            default: "Dietetyka kliniczna i psychodietetyka dopasowana do Ciebie. Jedz jak lubisz i czuj się dobrze.",
        }),
        socials: f.list({
            label: "Profile w mediach społecznościowych",
            max: 6,
            item: {
                network: f.select({ label: "Serwis (ikona)", options: SOCIAL_NETWORKS, default: "instagram" }),
                profile: f.link({ label: "Profil", default: { label: "Instagram", href: "https://www.instagram.com/" } }),
                handle: f.text({ label: "Nazwa profilu", default: "@nie.dieta" }),
            },
            default: [
                { network: "instagram", profile: { label: "Instagram", href: "https://www.instagram.com/nie.dieta/" }, handle: "@nie.dieta" },
                { network: "tiktok", profile: { label: "TikTok", href: "https://www.tiktok.com/@nie.dieta" }, handle: "@nie.dieta" },
                { network: "youtube", profile: { label: "YouTube", href: "https://www.youtube.com/@NieDieta" }, handle: "@NieDieta" },
            ],
        }),
        contactNote: f.text({ label: "Dopisek pod e-mailem", default: "Konsultacje online - gdziekolwiek jesteś." }),
        copyright: f.text({ label: "Prawa autorskie", default: "© 2026 NieDieta · Kinga Sobańska" }),
    },
    component: FooterView,
});
