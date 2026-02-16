"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroPatternBackground } from "@/components/HeroPatternBackground";

const PHRASE_PARTS = [
  "O Direito não deve apenas solucionar conflitos,",
  "mas prevenir dores",
  "e construir caminhos mais justos",
];

const STAGGER_DELAY = 0.25;
const ANIMATION_DURATION = 0.6;

export function HeroHome() {
  return (
    <section data-section-theme="dark" className="relative overflow-hidden bg-[var(--deep-olive)] pt-[160px] pb-24 text-[var(--cream-clean)] md:pt-[200px] md:pb-32">
      <HeroPatternBackground />
      <Container className="relative z-10">
        <div className="max-w-3xl">
          {/* Em cima, maior */}
          <motion.p
            className="font-heading text-2xl font-normal leading-tight md:text-3xl lg:text-4xl"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: ANIMATION_DURATION,
              delay: 0,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            Direito de Família e Sucessões
          </motion.p>

          {/* Em baixo, um pouco menor */}
          <div className="mt-6">
            {PHRASE_PARTS.map((part, i) => (
              <motion.p
                key={i}
                className="font-body text-lg font-medium leading-tight opacity-90 md:text-xl lg:text-2xl"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: ANIMATION_DURATION,
                  delay: STAGGER_DELAY + i * STAGGER_DELAY,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                {part}
              </motion.p>
            ))}
          </div>

          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: ANIMATION_DURATION,
              delay: PHRASE_PARTS.length * STAGGER_DELAY + 0.4,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <Button
              href="/areas"
              variant="outline"
              className="!border-[var(--cream-clean)] !text-[var(--cream-clean)] hover:!bg-[var(--cream-clean)] hover:!text-[var(--deep-olive)]"
            >
              Áreas de atuação
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
