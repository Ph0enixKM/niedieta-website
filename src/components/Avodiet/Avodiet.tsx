import type { CSSProperties } from "react";
import { defineSection, f, Image, RichText, Text, useValues } from "@bizid/cms";
import AvodietChat from "./AvodietChat.tsx";
import styles from "./Avodiet.module.css";

type Message = { _id: string; title: string; text: string };

/** Where we keep in touch: a photo of the AvoDiet app, and what clients find in it told as Kinga's chat messages
 * (see AvodietChat for how they are sent). */
function AvodietView() {
    const { messages } = useValues<{ messages: Message[] }>();

    return (
        <section className={styles.avodiet} id="aplikacja" aria-labelledby="aplikacja-title">
            <div className={`container ${styles.inner}`}>
                <figure className={styles.photo} data-reveal="left">
                    <span className={styles.tape} aria-hidden="true" />
                    <Image field="photo" />
                </figure>

                <div className={styles.text}>
                    <RichText field="title" as="h2" inline id="aplikacja-title" className={`h2 ${styles.title}`} data-reveal="" style={{ "--d": 80 } as CSSProperties} />
                    <Text field="lead" as="p" className={`lead ${styles.lead}`} data-reveal="" style={{ "--d": 160 } as CSSProperties} />

                    <div className={styles.chat} data-reveal="" style={{ "--d": 240 } as CSSProperties}>
                        <header className={styles.chatHead}>
                            <span className={styles.avatar}>
                                <Image field="avatar" />
                            </span>
                            <Text field="who" as="strong" className={styles.who} />
                        </header>

                        <AvodietChat messages={messages} />
                    </div>
                </div>
            </div>
        </section>
    );
}

export const AvodietSection = defineSection({
    type: "avodiet",
    label: "Aplikacja AvoDiet",
    description: "Zdjęcie aplikacji i okno czatu z wiadomościami od Kingi, wysyłanymi po kolei przy przewijaniu.",
    fields: {
        photo: f.image({
            label: "Zdjęcie aplikacji",
            default: {
                src: "/avodiet-app.webp",
                alt: "Aplikacja AvoDiet na telefonie: dzienniczek z zaplanowanymi posiłkami na cały dzień",
                width: 1000,
                height: 1778,
            },
        }),
        title: f.richText({
            label: "Tytuł",
            inline: true,
            tools: ["accent"],
            help: "Wyróżnienie pisze się odręcznie.",
            default: "Jesteśmy w kontakcie w aplikacji <mark>AvoDiet</mark>",
        }),
        lead: f.text({ label: "Opis", multiline: true, default: "Wszystko, czego potrzebujesz w trakcie naszej współpracy, masz pod ręką." }),
        avatar: f.image({
            label: "Zdjęcie w czacie",
            decorative: true,
            default: { src: "/brand/kinga-avatar-200.webp", alt: "", width: 200, height: 200 },
        }),
        who: f.text({ label: "Nadawca", default: "Kinga" }),
        messages: f.list({
            label: "Wiadomości",
            min: 1,
            max: 5,
            item: {
                title: f.text({ label: "Tytuł", default: "Nowa wiadomość" }),
                text: f.text({ label: "Treść", multiline: true }),
            },
            default: [
                {
                    title: "Czat ze mną",
                    text: "Piszesz, kiedy pojawi się pytanie, wątpliwość albo gorszy dzień - nie musisz czekać do kolejnego spotkania.",
                },
                { title: "Twój plan żywieniowy", text: "Jeśli wybierzesz współpracę dietetyczną, plan czeka na Ciebie właśnie tutaj." },
                {
                    title: "Baza posiłków",
                    text: "Razem z planem dostajesz dostęp do zbilansowanych i smacznych przepisów - na dni, gdy masz ochotę na coś nowego.",
                },
            ],
        }),
    },
    component: AvodietView,
});
