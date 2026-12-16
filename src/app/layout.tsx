import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, PT_Sans } from "next/font/google";
import localFont from "next/font/local";
import RevealObserver from "@/components/Reveal/RevealObserver";
import "./globals.css";

const tan = localFont({
    src: "./fonts/tan-nimbus.woff2",
    variable: "--font-tan",
    display: "swap",
});

// Tahoma is a system font, missing on Android, iOS and Linux: PT Sans (OFL) is the free humanist stand-in
// (see --font-tahoma in globals.css)
const ptSans = PT_Sans({
    weight: ["400", "700"],
    style: ["normal", "italic"],
    subsets: ["latin", "latin-ext"],
    variable: "--font-pt",
    display: "swap",
});

// JetBrains Mono (OFL): labels, prices, small notes and subtitles
const jetbrains = JetBrains_Mono({
    style: ["normal", "italic"],
    subsets: ["latin", "latin-ext"],
    variable: "--font-jetbrains",
    display: "swap",
});

// Kinga's own handwriting: letters, digits and . , : ; ! ?. Anything else
// (dashes, quotes, …) falls through to a tiny subset of Playwrite PL.
const kinga = localFont({
    src: "./fonts/kinga.woff2",
    variable: "--font-kinga",
    display: "swap",
});

const handFallback = localFont({
    src: "./fonts/hand-fallback.woff2",
    variable: "--font-hand-fallback",
    weight: "100 400",
    display: "swap",
    preload: false,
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
    themeColor: "#1a2440",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const fonts = [tan, ptSans, jetbrains, kinga, handFallback].map((font) => font.variable).join(" ");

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
