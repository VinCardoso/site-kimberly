import type { Metadata } from "next";
import { Playfair_Display, EB_Garamond } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Analytics } from "@/components/Analytics";
import { SplashProvider } from "@/context/SplashContext";
import { SplashScreen } from "@/components/SplashScreen";
import { CookieBar } from "@/components/CookieBar";
import { TransitionProvider } from "@/context/TransitionContext";
import { BarsOverlay } from "@/components/BarsOverlay";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kimberly Barreto Advocacia | Direito de Família e Sucessões",
  description:
    "Escritório especializado em Direito das Famílias e Sucessões, com atuação em Direito Internacional de Família. Atendimento humanizado para brasileiros no exterior e estrangeiros no Brasil.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${playfair.variable} ${garamond.variable} antialiased font-body`}
      >
        <Analytics />
        <SplashProvider>
          <TransitionProvider>
            <SplashScreen />
            <BarsOverlay />
            <Header />
            <main>
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <WhatsAppButton />
            <CookieBar />
          </TransitionProvider>
        </SplashProvider>
      </body>
    </html>
  );
}
