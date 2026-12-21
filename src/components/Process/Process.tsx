import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { defineSection, f, List, Text, useEditing, useValues } from "@bizid/cms";
import { HandHeart, SketchRing } from "../Sketch/Sketch.tsx";
import { rng, smoothPath } from "../../lib/sketch.ts";
import styles from "./Process.module.css";

// Keep in sync with Process.module.css
const PIN = "(min-width: 900px) and (min-height: 660px)";
const TRACK_H = 150;

interface Point {
    x: number;
    y: number;
}

interface Geometry {
    w: number;
    h: number;
    d: string;
    stations: Point[];
    start: Point;
    end: Point;
    orientation: "h" | "v";
    mode: "pin" | "scrub" | "follow";
    radius: number;
}

/**
 * "How we'd work together": a hand-drawn track connects the steps and the 3D berry
 * (see Berry/engine.ts → Roller) travels along it with the scroll. The track is measured
 * from the rendered step markers, so it always passes exactly through them. Whether it runs
 * across or down follows the layout CSS gave the steps (in the panel too, where the phone
 * preview is narrow while the window is not). The panel shows the section unpinned.
 */
function ProcessView() {
    const { steps } = useValues<{ steps: { _id: string }[] }>();
    const editing = useEditing();
    const boardRef = useRef<HTMLDivElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const [geo, setGeo] = useState<Geometry | null>(null);

    useEffect(() => {
        const board = boardRef.current;
        if (!board) return;
        const pinQuery = window.matchMedia(PIN);

        // layout offsets ignore transforms, so the reveal animation can't skew the measurement
        const centreWithin = (el: HTMLElement): Point => {
            let x = el.offsetWidth / 2;
            let y = el.offsetHeight / 2;
            let node: HTMLElement | null = el;
            while (node && node !== board) {
                x += node.offsetLeft;
                y += node.offsetTop;
                node = node.offsetParent as HTMLElement | null;
            }
            return { x, y };
        };

        const compute = () => {
            const b = { width: board.offsetWidth, height: board.offsetHeight };
            const anchors = Array.from(board.querySelectorAll<HTMLElement>("[data-station]")).map(centreWithin);
            if (!anchors.length || b.width === 0) return;
            const rand = rng(7);
            // steps side by side (wide layouts) or one under another
            const across = anchors.length > 1 ? Math.abs(anchors[1].y - anchors[0].y) < 4 : b.width >= 820;

            if (across) {
                const lineY = TRACK_H - 24;
                const endX = b.width - 150;
                const startX = Math.max(6, anchors[0].x - 56);
                const pts: [number, number][] = [[startX, lineY]];
                let prev = startX;
                anchors.forEach((a, i) => {
                    if (i > 0) pts.push([(prev + a.x) / 2, lineY + (rand() - 0.5) * 20]);
                    pts.push([a.x, lineY]);
                    prev = a.x;
                });
                pts.push([(prev + endX) / 2, lineY + (rand() - 0.5) * 20]);
                pts.push([endX, lineY - 2]);
                setGeo({
                    w: b.width,
                    h: TRACK_H,
                    d: smoothPath(pts),
                    stations: anchors.map((a) => ({ x: a.x, y: lineY })),
                    start: { x: startX, y: lineY },
                    end: { x: endX, y: lineY - 2 },
                    orientation: "h",
                    mode: pinQuery.matches && !editing ? "pin" : "scrub",
                    radius: Math.round(Math.min(32, Math.max(24, b.width / 40))),
                });
            } else {
                const lineX = 18;
                const endY = b.height - 64;
                const pts: [number, number][] = [[lineX, 4]];
                let prev = 4;
                for (const a of anchors) {
                    pts.push([lineX + (rand() - 0.5) * 12, (prev + a.y) / 2]);
                    pts.push([lineX, a.y]);
                    prev = a.y;
                }
                pts.push([lineX + (rand() - 0.5) * 12, (prev + endY) / 2]);
                pts.push([lineX, endY]);
                setGeo({
                    w: 64,
                    h: b.height,
                    d: smoothPath(pts),
                    stations: anchors.map((a) => ({ x: lineX, y: a.y })),
                    start: { x: lineX, y: 4 },
                    end: { x: lineX, y: endY },
                    orientation: "v",
                    mode: "follow",
                    radius: 17,
                });
            }
        };

        compute();
        const ro = new ResizeObserver(compute);
        ro.observe(board);
        // the steps' own size changes when their text does (or the layout switches between across and down)
        board.querySelectorAll("[data-station]").forEach((station) => ro.observe(station));
        pinQuery.addEventListener("change", compute);
        document.fonts?.ready.then(compute);
        return () => {
            ro.disconnect();
            pinQuery.removeEventListener("change", compute);
        };
    }, [editing, steps.length]);

    // Once the path is in the DOM, record how far along it each station sits (the engine reads these).
    useLayoutEffect(() => {
        const path = pathRef.current;
        const board = boardRef.current;
        if (!geo || !path || !board) return;
        const L = path.getTotalLength();
        const lengths = geo.stations.map((st) => {
            let lo = 0;
            let hi = L;
            for (let i = 0; i < 24; i++) {
                const mid = (lo + hi) / 2;
                const p = path.getPointAtLength(mid);
                const along = geo.orientation === "h" ? p.x < st.x : p.y < st.y;
                if (along) lo = mid;
                else hi = mid;
            }
            return Math.round(lo * 10) / 10;
        });
        board.dataset.stations = lengths.join(",");
        board.dataset.mode = geo.mode;
        board.dataset.radius = String(geo.radius);
    }, [geo]);

    return (
        <section id="wspolpraca" className={styles.process} data-berry-scroll data-editing={editing || undefined} aria-labelledby="wspolpraca-title">
            <div className={styles.sticky}>
                <div className={`container ${styles.inner}`}>
                    <header className={styles.header}>
                        <Text field="title" as="h2" id="wspolpraca-title" className="h2" data-reveal="" style={{ "--d": 80 } as CSSProperties} />
                        <Text field="sub" as="p" className={styles.sub} data-reveal="" style={{ "--d": 160 } as CSSProperties} />
                    </header>

                    <div ref={boardRef} className={styles.board} data-berry="process" style={{ "--count": steps.length } as CSSProperties}>
                        <svg
                            className={styles.track}
                            viewBox={geo ? `0 0 ${geo.w} ${geo.h}` : undefined}
                            style={geo ? { width: geo.w, height: geo.h } : undefined}
                            aria-hidden="true"
                        >
                            {geo && (
                                <>
                                    <path d={geo.d} className={styles.line} />
                                    <path d={geo.d} className={styles.trail} data-berry-trail="" />
                                    <path ref={pathRef} d={geo.d} fill="none" stroke="none" data-berry-track="" />
                                    {geo.stations.map((st, i) => (
                                        <circle key={i} cx={st.x} cy={st.y} r={5.5} className={styles.dot} data-step={i} />
                                    ))}
                                </>
                            )}
                        </svg>

                        <List field="steps" as="ol" itemAs="li" className={styles.steps}>
                            {(_step, i) => (
                                <div className={styles.step} data-step={i} data-reveal="" style={{ "--d": 120 + i * 110 } as CSSProperties}>
                                    <span className={styles.num} data-station="">
                                        <SketchRing className={styles.ring} seed={31 + i} strokeWidth={2.2} draw={false} />
                                        <span className={styles.digit}>{i + 1}</span>
                                    </span>
                                    <div>
                                        <Text field="title" as="h3" />
                                        <Text field="text" as="p" />
                                    </div>
                                </div>
                            )}
                        </List>

                        {geo && (
                            <div
                                className={`${styles.goal} ${geo.orientation === "v" ? styles.goalV : ""}`}
                                style={{ left: geo.end.x, top: geo.end.y }}
                                data-track-end=""
                            >
                                <HandHeart className={styles.heart} draw={false} />
                                <Text field="goal" />
                            </div>
                        )}

                        {geo?.orientation === "v" && (
                            // narrow layouts: the 3D berry's canvas rides on this, kept level with the reading line by CSS
                            <div className={styles.lane} style={{ top: geo.start.y, height: geo.end.y - geo.start.y }}>
                                <div className={styles.rider} data-berry-rider="" />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

export const ProcessSection = defineSection({
    type: "process",
    label: "Jak wygląda współpraca",
    description: "Kroki współpracy na odręcznej ścieżce, po której toczy się jagoda.",
    fields: {
        title: f.text({ label: "Tytuł", default: "Jak wyglądałaby nasza współpraca?" }),
        sub: f.text({ label: "Podtytuł", default: "Małe kroki, które prowadzą do trwałej zmiany." }),
        steps: f.list({
            label: "Kroki",
            min: 2,
            max: 6,
            item: {
                title: f.text({ label: "Tytuł kroku", default: "Nowy krok" }),
                text: f.text({ label: "Opis", multiline: true }),
            },
            default: [
                { title: "Poznajemy się", text: "Ustalamy cele, analizujemy Twoje potrzeby, styl życia i wyniki badań." },
                {
                    title: "Ustalamy plan działania",
                    text: "Dostajesz indywidualny plan i zalecenia dopasowane do Twojej codzienności, a nie odwrotnie.",
                },
                { title: "Wdrażasz zmiany z moim wsparciem", text: "Krok po kroku, z konsultacjami kontrolnymi i kontaktem ze mną w aplikacji." },
                { title: "Utrwalasz nawyki", text: "Uczysz się samodzielnie podejmować decyzje i cieszysz się efektami na dłużej." },
            ],
        }),
        goal: f.text({ label: "Meta ścieżki", default: "efekty, które zostają" }),
    },
    component: ProcessView,
});
