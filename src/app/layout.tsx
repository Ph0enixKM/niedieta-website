import type { Metadata, Viewport } from "next";
import { Inter, Zeyada } from "next/font/google";
import localFont from "next/font/local";
import RevealObserver from "@/components/Reveal/RevealObserver";
import "./globals.css";

const tan = localFont({
    src: "./fonts/tan-nimbus.woff2",
    variable: "--font-tan",
    display: "swap",
});

// Styl 3 (issue #20): Inter Black for every title, Inter for the text, and Zeyada - the closest free
// (OFL, with Polish letters) match for the "Secret Things" script - for the handwritten accents
const interBlack = Inter({
    subsets: ["latin", "latin-ext"],
    weight: "900",
    variable: "--font-inter-black",
    display: "swap",
});

const inter = Inter({
    subsets: ["latin", "latin-ext"],
    variable: "--font-inter",
    display: "swap",
});

const zeyada = Zeyada({
    subsets: ["latin", "latin-ext"],
    weight: "400",
    variable: "--font-zeyada",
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
    themeColor: "#3a1120",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const fonts = [tan, interBlack, inter, zeyada].map((font) => font.variable).join(" ");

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
