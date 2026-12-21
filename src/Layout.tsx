import type { ReactNode } from "react";
import { Global } from "@bizid/cms";
import BerryStage from "./components/Berry/BerryStage.tsx";
import RevealObserver from "./components/RevealObserver.tsx";

/** Every page: the floating header, the page's sections, the footer, the promotion bar and the 3D berries. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Global id="header" />
      <main>{children}</main>
      <Global id="footer" />
      <Global id="promo" />
      <BerryStage />
      <RevealObserver />
    </>
  );
}
