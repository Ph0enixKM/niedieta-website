import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Parisienne } from "next/font/google";
import localFont from "next/font/local";
import RevealObserver from "@/components/Reveal/RevealObserver";
import "./globals.css";

const tan = localFont({
    src: "./fonts/tan-nimbus.woff2",
    variable: "--font-tan",
    display: "swap",
});

const garet = localFont({
    src: [
        { path: "./fonts/garet-book.woff2", weight: "400", style: "normal" },
        { path: "./fonts/garet-heavy.woff2", weight: "800", style: "normal" },
    ],
    variable: "--font-garet",
    display: "swap",
});

// Styl 1 (issue #20): "Bootzy TM" isn't freely licensed, so titles use its closest free match, Bricolage
// Grotesque (OFL) in ExtraBold - the only weight loaded, so every title renders in it
const bricolage = Bricolage_Grotesque({
    subsets: ["latin", "latin-ext"],
    weight: "800",
    variable: "--font-bricolage",
    display: "swap",
});

const geist = localFont({
    src: "./fonts/geist-variable.woff2",
    variable: "--font-geist",
    weight: "100 900",
    display: "swap",
});

// "Shalala" stand-in: Parisienne (OFL), a looped monoline script with Polish diacritics
const parisienne = Parisienne({
    subsets: ["latin", "latin-ext"],
    weight: "400",
    variable: "--font-parisienne",
    display: "swap",
});

const description =
    "Dietetyczka kliniczna i psychodietetyczka Kinga Sobańska. Pomogę Ci lepiej poczuć się w swojej skórze - małymi krokami, z uwzględnieniem Twojego zdrowia. Konsultacje online, współpraca na 1, 3 i 6 miesięcy, plany posiłków w aplikacji i e-booki.";

export const metadata: Metadata = {
    metadataBase: new URL("https://niedieta.pl"),
    title: {
        default: "NieDieta - Jedz jak lubisz i czuj się dobrze",
        template: "%s · NieDieta",
    },
    description,
    openGraph: {
        title: "NieDieta - Jedz jak lubisz i czuj się dobrze",
        description,
        siteName: "NieDieta",
        locale: "pl_PL",
        type: "website",
        images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "NieDieta - Kinga Sobańska" }],
    },
    twitter: {
        card: "summary_large_image",
    },
};

export const viewport: Viewport = {
    themeColor: "#27301c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const fonts = [tan, garet, bricolage, geist, parisienne].map((font) => font.variable).join(" ");

    return (
        <html lang="pl" className={fonts} data-scroll-behavior="smooth" suppressHydrationWarning>
            <head>
                {/* lets CSS hide scroll-reveal content only when JS is running */}
                <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
            </head>
            <body>
                {children}
                <RevealObserver />
            </body>
        </html>
    );
}
