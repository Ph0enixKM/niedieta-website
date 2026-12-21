import type { CSSProperties } from "react";
import { defineSection, f, List, Text, useEditing } from "@bizid/cms";
import { MarkerBlob } from "../Sketch/Sketch.tsx";
import StoryQuote from "./StoryQuote.tsx";
import styles from "./Stories.module.css";

const TILT = ["-1.8deg", "1.2deg", "-0.8deg"];

type Story = { quote: string; name: string; context: string };

/** Opinions as sent by clients (only typos and punctuation corrected), signed with a first name or as anonymous. */
function StoriesView() {
    const editing = useEditing();

    return (
        <section className={styles.stories} id="opinie" aria-labelledby="opinie-title">
            <div className="container">
                <Text field="title" as="h2" id="opinie-title" className={`h2 ${styles.title}`} data-reveal="" style={{ "--d": 80 } as CSSProperties} />

                <List<Story> field="testimonials" as="ul" itemAs="li" className={styles.list}>
                    {(story, i) => (
                        <div data-reveal="" style={{ "--d": 140 + i * 130 } as CSSProperties}>
                            <figure className={styles.card} style={{ "--tilt": TILT[i % TILT.length] } as CSSProperties}>
                                <span className={styles.quoteMark} aria-hidden="true">
                                    <MarkerBlob className={styles.quoteBlob} seed={40 + i} />
                                    <span>“</span>
                                </span>
                                <StoryQuote />
                                <figcaption>
                                    {story.name || editing ? (
                                        <Text field="name" className={styles.name} />
                                    ) : (
                                        <span className={styles.context}>Opinia anonimowa</span>
                                    )}
                                    <Text field="context" className={styles.context} />
                                </figcaption>
                            </figure>
                        </div>
                    )}
                </List>
            </div>
        </section>
    );
}

export const StoriesSection = defineSection({
    type: "stories",
    label: "Opinie",
    description: "Historie podopiecznych: prawdziwe opinie, za zgodą autorów.",
    fields: {
        title: f.text({ label: "Tytuł", default: "Historie moich podopiecznych" }),
        testimonials: f.list({
            label: "Opinie",
            min: 1,
            item: {
                quote: f.text({ label: "Opinia", multiline: true, default: "Treść opinii" }),
                name: f.text({ label: "Podpis", help: "Puste: „Opinia anonimowa”.", placeholder: "Opinia anonimowa" }),
                context: f.text({ label: "Dopisek pod podpisem", placeholder: "np. współpraca 3 miesiące" }),
            },
            default: [
                {
                    quote: "Kinga, bardzo dziękuję za przygotowaną dietę ❤️ potrawy są bardzo smaczne, szybko i łatwo można je przygotować, a przede wszystkim bardzo dobrze się po nich czuję ❤️ używam Twoich przepisów już ponad 3 miesiące, zgubiłam „brzuszek” i czuję się naprawdę świetnie. Uwzględniłaś wszystkie moje sugestie i dzięki temu nawet nie czuję, że to dieta, bo jem po prostu co lubię. Oczywiście na weekendach często zdarza mi się zjeść coś na mieście, ale mimo to kaloryczność z „tygodnia” powoduje, że waga spada ❤️ chciałabym domówić u Ciebie dietę na sezon jesienno-zimowy i kontynuować dalej współpracę 💪💪💪💪 dziękuję jeszcze raz ❤️❤️❤️",
                    name: "Ewa",
                    context: "",
                },
                {
                    quote: "Myślałam kiedyś tak samo, że diety cud, że redukcja, że wyrzeczenia, ale od kiedy zdaję się na fachową konsultację dietetyczną, już wiem. Zmiany muszą wyjść od nas samych, żadnych wyrzeczeń, żadnych restrykcji. Tylko zdrowa zmiana nawyków. Ja razem z synkiem wprowadziliśmy takie zmiany i są efekty. Nie ma podjadania, bo jesteśmy zaspokojeni kalorycznie. A zmiany na ciele i większa energia przychodzą same. Dziękujemy za porady i prowadzenie.\nNajlepsza dietetyk 💗 Polecam 🤗",
                    name: "Iza",
                    context: "",
                },
                {
                    quote: "Dzień dobry Kingo\nTak, jadłospis dobiegł końca. Muszę przyznać, że bardzo mi służy i myślę jeszcze go stosować. Tym bardziej, że zrobiłem już zakupy na cały tydzień 😆 Od początku stosowania diety schudłem 7 kg, a ciśnienie krwi utrzymuje się w granicach normy. Przed chwilą mierzyłem i mam 120/67. Czasami jest jeszcze niższe. Jak tak dalej będzie, to skonsultuję z lekarzem zmniejszenie dawki leków albo całkowite ich odstawienie. Dużym plusem Twojej diety jest też zmiana nawyków żywieniowych. Już wiem mniej więcej kiedy, jakie produkty i ile jeść w ciągu dnia. Za jakiś czas się odezwę i poproszę o zmianę jadłospisu. Dziękuję bardzo za pomoc i pozdrawiam serdecznie 🙂",
                    name: "",
                    context: "",
                },
            ],
        }),
    },
    component: StoriesView,
});
