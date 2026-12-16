import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Alex_Brush, Lora } from "next/font/google";
import RevealObserver from "@/components/Reveal/RevealObserver";
import "./globals.css";

const tan = localFont({
    src: "./fonts/tan-nimbus.woff2",
    variable: "--font-tan",
    display: "swap",
});

const geist = localFont({
    src: "./fonts/geist-variable.woff2",
    variable: "--font-geist",
    weight: "100 900",
    display: "swap",
});

// Style 2 ("Italic" + Alex Brush, rust-brown): the card's bold serif italic is matched by Lora - italic for every
// title, upright for the larger reading text - and Alex Brush writes the script accents
const lora = Lora({
    subsets: ["latin", "latin-ext"],
    style: ["normal", "italic"],
    variable: "--font-lora",
    display: "swap",
});

const alexBrush = Alex_Brush({
    subsets: ["latin", "latin-ext"],
    weight: "400",
    variable: "--font-alex-brush",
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
    themeColor: "#6a2a1a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const fonts = [tan, geist, lora, alexBrush].map((font) => font.variable).join(" ");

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
