import Image from "next/image";
import { getAreas, getStrapiMediaUrl } from "@/lib/strapi";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata = {
  title: "Áreas de Atuação | Kimberly Barreto Advocacia",
  description:
    "Conheça as áreas de atuação do escritório: Direito de Família, Sucessões, Direito Internacional e Consultoria Jurídica.",
};

const PLACEHOLDER_AREAS = [
  {
    slug: "direito-de-familia",
    title: "Direito de Família",
    shortDescription: "Divórcio, guarda, pensão alimentícia, união estável e mais.",
  },
  {
    slug: "direito-das-sucessoes",
    title: "Direito das Sucessões",
    shortDescription: "Inventário, planejamento sucessório, testamento e partilha.",
  },
  {
    slug: "direito-internacional-de-familia-e-sucessoes",
    title: "Direito Internacional de Família e Sucessões",
    shortDescription: "Casos com elemento internacional, brasileiros no exterior.",
  },
  {
    slug: "consultoria-juridica",
    title: "Consultoria Jurídica",
    shortDescription: "Orientação preventiva, pareceres e planejamento patrimonial.",
  },
];

export default async function AreasPage() {
  const areas = await getAreas();
  const displayAreas = areas.length > 0 ? areas : PLACEHOLDER_AREAS;

  return (
    <>
      <Section variant="dark">
        <Container>
          <h1 className="font-heading text-center text-4xl font-normal md:text-5xl">
            Áreas de Atuação
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-center font-body text-lg text-[var(--cream-clean)]/90">
            O escritório é especializado em Direito das Famílias e Sucessões,
            oferecendo assessoria completa e personalizada em cada área.
          </p>
        </Container>
      </Section>

      <Section variant="white">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {displayAreas.map((area) => (
              <Card key={area.slug} href={`/areas/${area.slug}`}>
                <div className="flex gap-6">
                  {"icon" in area && area.icon && (
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={getStrapiMediaUrl(
                          (area.icon as { url?: string })?.url ?? ""
                        )}
                        alt=""
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <h2 className="font-heading text-xl font-semibold text-[var(--deep-olive)]">
                      {area.title}
                    </h2>
                    <p className="mt-2 font-body text-[var(--deep-olive)]/80">
                      {area.shortDescription ||
                        ("description" in area && area.description
                          ? String(area.description).slice(0, 150) + "..."
                          : "")}
                    </p>
                    <span className="mt-4 inline-block font-body text-sm text-[var(--emerald-shadow)]">
                      Saiba mais
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section variant="cream">
        <Container>
          <p className="text-center font-body text-[var(--deep-olive)]">
            Cada caso é único e merece atenção especializada. Para mais
            informações, consulte a página de{" "}
            <a href="/contato" className="underline hover:text-[var(--emerald-shadow)]">
              contato
            </a>
            .
          </p>
        </Container>
      </Section>
    </>
  );
}
