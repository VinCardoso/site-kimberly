"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTransition } from "@/context/TransitionContext";

const BAR_COUNT = 6;
const COVER_DURATION = 0.7;
const REVEAL_DURATION = 0.8;
const STAGGER = 0.08;

// Barras centrais que contêm o símbolo (índices 1, 2, 3, 4)
const LOGO_BAR_START = 1;
const LOGO_BAR_END = 4;

const COVER_TOTAL_MS = (COVER_DURATION + (BAR_COUNT - 1) * STAGGER) * 1000;
const REVEAL_TOTAL_MS = (REVEAL_DURATION + (BAR_COUNT - 1) * STAGGER) * 1000;

export function BarsOverlay() {
  const ctx = useTransition();
  const state = ctx?.state ?? "idle";
  const onCoverComplete = ctx?.onCoverComplete ?? (() => {});
  const onRevealComplete = ctx?.onRevealComplete ?? (() => {});

  useEffect(() => {
    if (state === "covering") {
      const t = setTimeout(onCoverComplete, COVER_TOTAL_MS);
      return () => clearTimeout(t);
    }
  }, [state, onCoverComplete]);

  useEffect(() => {
    if (state === "revealing") {
      const t = setTimeout(onRevealComplete, REVEAL_TOTAL_MS);
      return () => clearTimeout(t);
    }
  }, [state, onRevealComplete]);

  if (state === "idle") return null;

  const isCovering = state === "covering";
  const isRevealing = state === "revealing";

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
      style={{ contain: "layout paint" }}
    >
      {Array.from({ length: BAR_COUNT }).map((_, i) => {
        const hasLogo = i >= LOGO_BAR_START && i <= LOGO_BAR_END;

        return (
          <motion.div
            key={i}
            className="absolute top-0 bottom-0 overflow-hidden bg-[var(--deep-olive)]"
            style={{
              left: `${(i / BAR_COUNT) * 100}%`,
              width: `${100 / BAR_COUNT + 1}%`,
              willChange: "transform",
            }}
            initial={isCovering ? { y: "100%" } : false}
            animate={
              isCovering || state === "navigating"
                ? { y: 0 }
                : isRevealing
                  ? { y: "-100%" }
                  : { y: "100%" }
            }
            transition={{
              duration: isCovering ? COVER_DURATION : REVEAL_DURATION,
              ease: [0.32, 0.72, 0, 1],
              delay: isCovering ? i * STAGGER : (BAR_COUNT - 1 - i) * STAGGER,
            }}
          >
            {/* Fatia do símbolo dentro da barra - move junto com ela */}
            {hasLogo && (
              <div
                className="absolute top-0 h-full"
                style={{
                  left: `calc(-1 * ${(i / BAR_COUNT) * 100}vw)`,
                  width: "100vw",
                }}
              >
                <div className="flex h-full w-full items-center justify-center">
                  <Image
                    src="/simbolo-bege.svg"
                    alt=""
                    width={190}
                    height={157}
                    className="h-auto w-[20vw] max-w-[100px] object-contain"
                    priority
                    aria-hidden
                  />
                </div>
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
