import { defineSection, f, RichText, Text } from "@bizid/cms";
import { cssVars, underlineMask } from "../../lib/sketchCss.ts";
import styles from "./PageHeader.module.css";

const UNDERLINE = cssVars({ "--underline": underlineMask(8, 5) });

/** The top of a page the client adds: a title (the marked word in Kinga's hand, underlined) and a short lead. */
function PageHeaderView() {
    return (
        <header className={styles.header}>
            <div className="container">
                <RichText field="title" as="h1" inline className={styles.title} style={UNDERLINE} />
                <Text field="lead" as="p" className={`lead ${styles.lead}`} />
            </div>
        </header>
    );
}

export const PageHeaderSection = defineSection({
    type: "page-header",
    label: "Nagłówek strony",
    description: "Tytuł podstrony i krótki opis pod nim.",
    fields: {
        title: f.richText({
            label: "Tytuł",
            inline: true,
            tools: ["accent"],
            help: "Wyróżnienie pisze się odręcznie i dostaje podkreślenie.",
            default: "Nowa <mark>strona</mark>",
        }),
        lead: f.text({ label: "Opis", multiline: true, default: "Kilka zdań o tym, co znajdziesz na tej stronie." }),
    },
    component: PageHeaderView,
});
