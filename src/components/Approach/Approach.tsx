import type { CSSProperties } from "react";
import { defineSection, f, List, RichText, Text } from "@bizid/cms";
import Clipboard from "../Clipboard/Clipboard.tsx";
import { cssVars, strikeMask } from "../../lib/sketchCss.ts";
import { HandCheck } from "../Sketch/Sketch.tsx";
import styles from "./Approach.module.css";

const STRIKE = cssVars({ "--strike": strikeMask() });

/** "No rigid diet": the marked words of the title are struck through by hand, then what you get instead, ticked off on a clipboard. */
function ApproachView() {
    return (
        <section className={styles.approach} aria-labelledby="podejscie-title">
            <div className="container">
                <div className={styles.stack}>
                    <div className={styles.head}>
                        <RichText field="title" as="h2" inline id="podejscie-title" className={`h2 ${styles.nodiet}`} data-reveal="" style={STRIKE} />
                        <Text field="text" as="p" className={styles.copy} data-reveal="" style={{ "--d": 150 } as CSSProperties} />
                    </div>

                    <Clipboard data-reveal="scale" style={{ "--d": 120 } as CSSProperties}>
                        <Text field="gainsTitle" as="h3" className={styles.gainsTitle} />
                        <List field="gains" as="ul" itemAs="li" className={styles.gains}>
                            {(_gain, i) => (
                                <>
                                    <span className={styles.box} aria-hidden="true">
                                        <HandCheck className={styles.check} delay={650 + i * 260} />
                                    </span>
                                    <Text field="text" />
                                </>
                            )}
                        </List>
                    </Clipboard>
                </div>
            </div>
        </section>
    );
}

export const ApproachSection = defineSection({
    type: "approach",
    label: "Bez sztywnej diety",
    description: "Tytuł z odręcznie przekreślonymi słowami i lista „Co zyskasz w zamian?” na podkładce.",
    fields: {
        title: f.richText({
            label: "Tytuł",
            inline: true,
            tools: ["accent"],
            help: "Wyróżnione słowa są przekreślone odręcznie.",
            default: "Ode mnie nie dostaniesz kolejnej <mark>sztywnej diety</mark>,",
        }),
        text: f.text({ label: "Dopowiedzenie", multiline: true, default: "za to popracujemy nad rozwiązaniami, które jesteś w stanie utrzymać." }),
        gainsTitle: f.text({ label: "Tytuł listy", default: "Co zyskasz w zamian?" }),
        gains: f.list({
            label: "Lista",
            min: 1,
            max: 6,
            item: { text: f.text({ label: "Tekst", default: "Nowy punkt" }) },
            default: [
                { text: "plan dopasowany do Twojej sytuacji" },
                { text: "akceptowalne przez Ciebie nawyki do wdrożenia" },
                { text: "wsparcie podczas całego procesu" },
            ],
        }),
    },
    component: ApproachView,
});
