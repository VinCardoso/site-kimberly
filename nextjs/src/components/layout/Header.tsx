"use client";

import { TransitionLink } from "@/components/TransitionLink";
import { SymbolLogo } from "@/components/SymbolLogo";
import { NameLogo } from "@/components/NameLogo";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSplashComplete } from "@/context/SplashContext";
import { useHeaderState } from "@/hooks/useHeaderState";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/nossa-essencia", label: "Nossa Essência" },
  { href: "/areas", label: "Áreas de Atuação" },
  { href: "/blog", label: "Conteúdo Jurídico" },
  { href: "/contato", label: "Contato" },
];

const STAGGER_DELAY = 0.08;

// Tamanhos do logo: inicial (topo) → final (scrollado)
const SYMBOL_SIZE_INITIAL = 40;
const SYMBOL_SIZE_FINAL = 35;
const NAME_WIDTH_INITIAL = 250;
const NAME_WIDTH_FINAL = 200;

// Valores interpolados: progress 0 = topo, progress 1 = scrollado
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const splashComplete = useSplashComplete();
  const { scrollProgress, isDarkBackground } = useHeaderState();

  const closeMenu = () => setMenuOpen(false);

  const logoVariant = isDarkBackground ? "bege" : "verde";
  const iconColor = isDarkBackground ? "text-[var(--cream-clean)]" : "text-[var(--deep-olive)]";

  // Interpolação baseada no scroll (0 = topo, 1 = scrollado)
  const headerHeight = lerp(100, 64, scrollProgress);
  const innerPaddingY = lerp(0, 8, scrollProgress);
  const logoGap = lerp(10, 4, scrollProgress);
  const symbolSize = lerp(SYMBOL_SIZE_INITIAL, SYMBOL_SIZE_FINAL, scrollProgress);
  const nameWidth = lerp(NAME_WIDTH_INITIAL, NAME_WIDTH_FINAL, scrollProgress);
  const nameHeight = nameWidth * (135 / 972); // aspect ratio do NameLogo

  // Transição suave de posição: vertical (acima/abaixo) → horizontal (lado a lado)
  const symbolTranslateY = lerp(-(logoGap + nameHeight) / 2, 0, scrollProgress);
  const symbolTranslateX = lerp((logoGap + nameWidth) / 2, 0, scrollProgress);
  const nameTranslateY = lerp((logoGap + symbolSize) / 2, 0, scrollProgress);
  const nameTranslateX = lerp(-(symbolSize + logoGap) / 2, 0, scrollProgress);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 bg-transparent"
      style={{ height: `${headerHeight}px` }}
    >
      {/* Logo à esquerda, menu à direita */}
      <div
        className="relative mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-full"
        style={{
          paddingTop: `${innerPaddingY}px`,
          paddingBottom: `${innerPaddingY}px`,
        }}
      >
        <div className="flex min-h-[40px] min-w-0 flex-1 items-center justify-between">
          <TransitionLink
            href="/"
            className="flex items-center justify-start"
          >
            <div
              className="flex flex-row items-center justify-start"
              style={{ gap: `${logoGap}px` }}
            >
              <SymbolLogo
                variant={logoVariant}
                className="aspect-[190/157] shrink-0"
                style={{
                  height: `${symbolSize}px`,
                  width: `${symbolSize}px`,
                  transform: `translate(${symbolTranslateX}px, ${symbolTranslateY}px)`,
                }}
              />
              <NameLogo
                variant={logoVariant}
                className="aspect-[972/135] shrink-0"
                style={{
                  width: `${nameWidth}px`,
                  transform: `translate(${nameTranslateX}px, ${nameTranslateY}px)`,
                }}
              />
            </div>
          </TransitionLink>

          {/* Botão hamburger - sempre visível (desktop e mobile) */}
          <motion.button
          type="button"
          className={`z-[60] flex h-10 w-10 items-center justify-center transition-colors duration-300 ${iconColor}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          initial={{ opacity: 0 }}
          animate={{ opacity: splashComplete ? 1 : 0 }}
          transition={{ duration: 0.5, delay: splashComplete ? 0.2 : 0 }}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Menu overlay - desliza da direita para esquerda */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[55] bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              aria-hidden
            />

            {/* Painel do menu */}
            <motion.nav
              className="fixed right-0 top-0 z-[58] flex h-full w-full max-w-sm flex-col bg-[var(--deep-olive)] shadow-xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: 0.35,
                ease: [0.32, 0.72, 0, 1],
              }}
              aria-label="Menu principal"
            >
              <div className="flex flex-1 flex-col justify-center px-8 py-12">
                <ul className="flex flex-col gap-6">
                  {navLinks.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      transition={{
                        duration: 0.3,
                        delay: i * STAGGER_DELAY,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                    >
                      <TransitionLink
                        href={link.href}
                        className="block font-body text-xl font-medium text-[var(--cream-clean)] transition hover:text-white hover:underline"
                        onClick={closeMenu}
                      >
                        {link.label}
                      </TransitionLink>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
