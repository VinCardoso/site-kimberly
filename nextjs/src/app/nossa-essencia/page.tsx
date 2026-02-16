import Image from "next/image";
import { getAbout, getStrapiMediaUrl } from "@/lib/strapi";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { HeroTitle } from "@/components/HeroTitle";

export const metadata = {
  title: "Nossa Essência | Kimberly Barreto Advocacia",
  description:
    "Conheça a Dra. Kimberly Barreto e o escritório especializado em Direito de Família e Sucessões.",
};

export default async function NossaEssenciaPage() {
  const about = await getAbout();

  const biography =
    about?.biography ??
    "A Dra. Kimberly Barreto é advogada especializada em Direito das Famílias e Sucessões, com atuação destacada em Direito Internacional de Família.";
  const mission =
    about?.mission ?? "Prestar assessoria jurídica especializada com humanização e excelência.";
  const vision =
    about?.vision ?? "Ser referência em Direito de Família e Sucessões.";
  const values =
    about?.values ??
    "Ética, humanização, excelência técnica e compromisso com o cliente.";
  const approach =
    about?.approach ??
    "O escritório trabalha com metodologia de atendimento personalizada, buscando compreender cada caso em sua singularidade.";
  const whyFamilyLaw =
    about?.whyFamilyLaw ??
    "A escolha pela especialização em Direito das Famílias e Sucessões reflete o compromisso em atuar em uma área que impacta diretamente a vida das pessoas.";

  return (
    <>
      <Section variant="dark">
        <Container>
          <HeroTitle>
            <h1 className="font-heading text-center text-4xl font-normal md:text-5xl">
              Nossa Essência
            </h1>
          </HeroTitle>
        </Container>
      </Section>

      <Section variant="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {about?.photo && (
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                <Image
                  src={getStrapiMediaUrl(
                    (about.photo as { url?: string })?.url ?? ""
                  )}
                  alt="Dra. Kimberly Barreto"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            )}
            <div>
              <h2 className="font-heading mb-6 text-2xl font-semibold">
                Sobre a Dra. Kimberly Barreto
              </h2>
              <div className="prose prose-lg max-w-none font-body text-[var(--deep-olive)]">
                {typeof biography === "string" ? (
                  <p className="whitespace-pre-line">{biography}</p>
                ) : (
                  <p>{String(biography)}</p>
                )}
              </div>
              {about?.formation && (
                <>
                  <h3 className="font-heading mt-8 mb-4 text-xl font-semibold">
                    Formação
                  </h3>
                  <div className="font-body text-[var(--deep-olive)]">
                    {typeof about.formation === "string" ? (
                      <p className="whitespace-pre-line">{about.formation}</p>
                    ) : (
                      <p>{String(about.formation)}</p>
                    )}
                  </div>
                </>
              )}
              {about?.oab && (
                <p className="mt-4 font-body text-sm text-[var(--deep-olive)]/80">
                  OAB: {about.oab}
                </p>
              )}
            </div>
          </div>
        </Container>
      </Section>

      <Section variant="cream">
        <Container>
          <h2 className="font-heading mb-12 text-center text-3xl font-normal">
            Missão, Visão e Valores
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="font-heading mb-4 text-lg font-semibold text-[var(--emerald-shadow)]">
                Missão
              </h3>
              <p className="font-body text-[var(--deep-olive)]">{mission}</p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="font-heading mb-4 text-lg font-semibold text-[var(--emerald-shadow)]">
                Visão
              </h3>
              <p className="font-body text-[var(--deep-olive)]">{vision}</p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="font-heading mb-4 text-lg font-semibold text-[var(--emerald-shadow)]">
                Valores
              </h3>
              <p className="font-body text-[var(--deep-olive)]">
                {typeof values === "string" ? values : String(values)}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section variant="white">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="font-heading mb-6 text-2xl font-semibold">
              Abordagem de Trabalho
            </h2>
            <p className="font-body text-lg leading-relaxed text-[var(--deep-olive)]">
              {typeof approach === "string" ? approach : String(approach)}
            </p>
          </div>
        </Container>
      </Section>

      <Section variant="cream">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="font-heading mb-6 text-2xl font-semibold">
              Por que Direito das Famílias e Sucessões?
            </h2>
            <p className="font-body text-lg leading-relaxed text-[var(--deep-olive)]">
              {typeof whyFamilyLaw === "string"
                ? whyFamilyLaw
                : String(whyFamilyLaw)}
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
