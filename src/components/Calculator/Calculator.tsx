import { defineSection, f, RichText, Text } from "@bizid/cms";
import { cssVars, underlineMask } from "../../lib/sketchCss.ts";
import CalculatorForm from "./CalculatorForm.tsx";
import styles from "./Calculator.module.css";

const UNDERLINE = cssVars({ "--underline": underlineMask(6, 5) });

/** BMI, PPM and CPM: the heading (the marked word written in by hand and underlined), then the form and results. */
function CalculatorView() {
    return (
        <div className={styles.page}>
            <div className="container">
                <header className={styles.header}>
                    <RichText field="title" as="h1" inline className={styles.title} style={UNDERLINE} />
                    <Text field="lead" as="p" className={`lead ${styles.lead}`} />
                </header>
                <CalculatorForm />
            </div>
        </div>
    );
}

export const CalculatorSection = defineSection({
    type: "calculator",
    label: "Kalkulator",
    description: "Kalkulator BMI, PPM i CPM. Formularz i wzory są w kodzie; tu zmienisz nagłówek i teksty przy wynikach.",
    fields: {
        title: f.richText({
            label: "Tytuł",
            inline: true,
            tools: ["accent"],
            help: "Wyróżnienie pisze się odręcznie i dostaje podkreślenie.",
            default: "Policz swoje <mark>zapotrzebowanie</mark>",
        }),
        lead: f.text({
            label: "Opis",
            multiline: true,
            default: "Wypełnij dane i poznaj swoje BMI, podstawową przemianę materii (PPM) i całkowitą przemianę materii (CPM).",
        }),
        disclaimer: f.text({
            label: "Zastrzeżenie pod wynikami",
            multiline: true,
            default:
                "Jeśli jesteś w ciąży albo masz jakąś jednostkę chorobową lub jesteś sportowcem, to niektóre z tych wskaźników mogą być niemiarodajne. W takim wypadku skonsultuj się z dietetykiem lub lekarzem.",
        }),
        ctaText: f.text({
            label: "Zachęta",
            multiline: true,
            default: "Chcesz przełożyć liczby na codzienne jedzenie, które jesteś w stanie utrzymać?",
        }),
        cta: f.link({ label: "Przycisk", default: { label: "Umów konsultację", href: "/#oferta" } }),
    },
    component: CalculatorView,
});
