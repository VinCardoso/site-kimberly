"use client";

import { TransitionLink } from "@/components/TransitionLink";
import { Button } from "@/components/ui/Button";

type Area = {
  slug: string;
  title: string;
  shortDescription?: string;
  description?: string;
};

const INTRO_TEXT =
  "O escritório atua de forma especializada em Direito de Família e Sucessões, oferecendo acompanhamento jurídico completo para questões familiares, sucessórias e internacionais.";

// Ícone minimalista inspirado no print (chave/símbolo de fundamento)
function AreasIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {/* Três círculos sobrepostos no topo */}
      <circle cx="24" cy="16" r="10" />
      <circle cx="32" cy="24" r="10" />
      <circle cx="16" cy="24" r="10" />
      {/* Haste vertical */}
      <line x1="24" y1="32" x2="24" y2="52" />
      {/* Base */}
      <line x1="18" y1="52" x2="30" y2="52" />
      <line x1="20" y1="52" x2="20" y2="58" />
      <line x1="28" y1="52" x2="28" y2="58" />
    </svg>
  );
}

export function AreasStickySection({ areas }: { areas: Area[] }) {
  return (
    <section data-section-theme="light" className="bg-[var(--cream-clean)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-0 gap-0 lg:grid-cols-[42%_1fr]">
          {/* Coluna esquerda: sticky */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="bg-[var(--cream-clean)] py-16 lg:py-24 lg:pr-12">
              <h2 className="font-heading text-3xl font-normal leading-tight text-[var(--deep-olive)] md:text-4xl lg:text-[2.5rem]">
                Áreas de
                <br />
                Atuação
              </h2>

              <div className="mt-8 text-[var(--emerald-shadow)]/70">
                <AreasIcon className="h-16 w-12 md:h-20 md:w-14" />
              </div>

              <p className="mt-8 font-body text-base leading-relaxed text-[var(--deep-olive)]/85">
                {INTRO_TEXT}
              </p>
            </div>
          </div>

          {/* Coluna direita: itens com scroll */}
          <div className="divide-y divide-[var(--emerald-shadow)]/10 bg-white">
            {areas.map((area, index) => (
              <div
                key={area.slug}
                className={`px-6 py-12 md:px-10 md:py-16 ${
                  index % 2 === 1 ? "bg-[var(--cream-clean)]/50" : "bg-white"
                }`}
              >
                <TransitionLink href={`/areas/${area.slug}`} className="group block">
                  <h3 className="font-heading text-xl font-semibold text-[var(--deep-olive)] transition group-hover:text-[var(--emerald-shadow)] md:text-2xl">
                    {area.title}
                  </h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-[var(--deep-olive)]/75 md:text-base">
                    {area.shortDescription || area.description?.slice(0, 150) + "..."}
                  </p>
                  <span className="mt-4 inline-block font-body text-xs font-medium uppercase tracking-wider text-[var(--deep-olive)] underline decoration-[var(--emerald-shadow)]/50 underline-offset-2 transition group-hover:text-[var(--emerald-shadow)] group-hover:decoration-[var(--emerald-shadow)]">
                    Saiba mais
                  </span>
                </TransitionLink>
              </div>
            ))}
            <div className="flex justify-center px-6 py-12 md:px-10 md:py-16">
              <Button href="/areas">Ver todas as áreas</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
