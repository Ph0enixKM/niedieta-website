import { defineSection, f, List, RichText, Text, useEditing } from "@bizid/cms";
import styles from "./Faq.module.css";

function Plus() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
        </svg>
    );
}

/** Questions that open one by one. The panel shows every answer open, to edit it. */
function FaqView() {
    const editing = useEditing();

    return (
        <section className={styles.faq} id="faq" aria-labelledby="faq-title">
            <div className={`container ${styles.inner}`}>
                <Text field="title" as="h2" id="faq-title" className="h2" data-reveal="" />

                <div data-reveal="">
                <List field="items" as="div" className={styles.list}>
                    {() =>
                        editing ? (
                            <div className={styles.item} data-open="">
                                <div className={styles.summary}>
                                    <Text field="question" />
                                    <Plus />
                                </div>
                                <RichText field="answer" className={styles.answer} />
                            </div>
                        ) : (
                            <details className={styles.item}>
                                <summary className={styles.summary}>
                                    <Text field="question" />
                                    <Plus />
                                </summary>
                                <RichText field="answer" className={styles.answer} />
                            </details>
                        )
                    }
                </List>
                </div>
            </div>
        </section>
    );
}

const answer = (...paragraphs: string[]) => paragraphs.map((p) => `<p>${p}</p>`).join("");

export const FaqSection = defineSection({
    type: "faq",
    label: "FAQ",
    description: "Najczęściej zadawane pytania, rozwijane jedno po drugim.",
    fields: {
        title: f.text({ label: "Tytuł", default: "Najczęściej zadawane pytania" }),
        items: f.list({
            label: "Pytania",
            min: 1,
            item: {
                question: f.text({ label: "Pytanie", default: "Nowe pytanie?" }),
                answer: f.richText({ label: "Odpowiedź", tools: ["bold", "italic", "link", "lists"], default: "<p>Odpowiedź.</p>" }),
            },
            default: [
                {
                    question: "Czy dostanę gotowy jadłospis?",
                    answer: answer(
                        "Jeśli wspólnie uznamy, że jest Ci potrzebny - tak. Indywidualny 7-dniowy jadłospis otrzymasz w PDF i w aplikacji, w ciągu 3 dni roboczych od pierwszej konsultacji, a przy współpracy na 3 lub 6 miesięcy aktualizuję go co 31\u00a0dni. Na konsultacji dokładnie omówimy, jak możemy wykorzystać to narzędzie w Twojej sytuacji oraz jak sprawić, aby nie przywiązywać się do niego na stałe.",
                        "Gotowe plany posiłków, odświeżane co dwa tygodnie, znajdziesz też w NieDiecie w Apce.",
                    ),
                },
                {
                    question: "Czy muszę liczyć kalorie?",
                    answer: answer(
                        "Liczenie kalorii nie jest warunkiem współpracy, ponieważ każda z nas jest inna i nie każdej to narzędzie służy. Skupiamy się głównie na nawykach, komponowaniu posiłków oraz obserwacji sygnałów płynących z organizmu. Jestem jednak świadoma, że łatwo przeszacować kalorie i często na początku współpracy proponuję to rozwiązanie, choćby jako eksperyment czy jedno z narzędzi samokontroli.",
                    ),
                },
                {
                    question: "Jak wyglądają spotkania?",
                    answer: answer(
                        "Spotykamy się online, dlatego zawsze sugeruję, aby to było miejsce, w którym czujesz się komfortowo. Rozmawiamy o Twoich celach, stylu życia, drodze, którą przebyłaś, i o miejscu, w którym się teraz znajdujesz - wszystko w spokojnej atmosferze i bez oceniania.",
                        "Przez cały czas współpracy jesteśmy w stałym kontakcie przez aplikację AvoDiet. Znajdziesz w niej czat, ale także dostęp do bazy posiłków, więc na pewno nie zabraknie Ci inspiracji podczas naszej współpracy.",
                    ),
                },
                {
                    question: "Czy współpraca jest dla mnie, jeśli choruję i/lub przyjmuję leki?",
                    answer: answer(
                        "Jak najbardziej. Jako dietetyczka kliniczna dopasowuję zalecenia do Twojego stanu zdrowia, wyników badań i przyjmowanych leków. Dietoterapia jest ważnym wsparciem dla leczenia, ale go nie zastępuje, dlatego warto zostać także pod opieką lekarza.",
                    ),
                },
                {
                    question: "Z jakimi osobami nie współpracujesz?",
                    answer: answer(
                        "Nie współpracuję z osobami cierpiącymi na zaburzenia odżywiania, dziećmi poniżej 12. roku życia oraz sportowcami. W przypadku wątpliwości skontaktuj się ze mną :)",
                    ),
                },
                {
                    question: "Nie wiem, którą opcję wybrać - co zrobić?",
                    answer: answer(
                        "Jeśli chcesz na spokojnie przyjrzeć się swojej sytuacji i dostać plan na start, wybierz 1 miesiąc współpracy. Jeżeli zależy Ci na konkretnym, długofalowym wsparciu i stałym kontakcie, wybierz współpracę na 3 lub 6 miesięcy.",
                        "A jeśli wolisz działać samodzielnie, ale szukasz inspiracji na zbilansowane zdrowe posiłki i chcesz otrzymywać sezonowe plany żywieniowe co 2 tygodnie, sprawdź NieDietę w Apce - 3 dni próbnego jadłospisu możesz przetestować za darmo.",
                        "Jeżeli nadal masz wątpliwości - napisz do mnie, pomogę Ci dobrać opcję, która będzie dla Ciebie odpowiednia.",
                    ),
                },
                {
                    question: "Jakie mogę osiągnąć efekty?",
                    answer: answer(
                        "To zależy od Twojego celu - dla jednej osoby będzie nauka lepszych wyborów żywieniowych, dla innej konkretna poprawa wyników badań. Z doświadczenia jednak wiem, że często to pytanie zadajecie w kontekście utraty masy ciała. Nie obiecuję cudów, ponieważ prawdą jest, że zmiana zależy w znacznej większości od Ciebie, a ja jestem Twoją towarzyszką w tej drodze. Gdybyśmy miały operować na statystykach i liczbach, zdrową redukcję szacuje się na 0,5-1\u00a0kg masy ciała na tydzień i w taką zazwyczaj celujemy przy nadwadze/otyłości.",
                    ),
                },
            ],
        }),
    },
    component: FaqView,
});
