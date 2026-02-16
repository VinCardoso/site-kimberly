import Image from "next/image";
import { notFound } from "next/navigation";
import { RichText } from "@/components/RichText";
import { getAreaBySlug, getAreas, getStrapiMediaUrl } from "@/lib/strapi";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export async function generateStaticParams() {
  const areas = await getAreas();
  if (areas.length === 0) {
    return [
      { slug: "direito-de-familia" },
      { slug: "direito-das-sucessoes" },
      { slug: "direito-internacional-de-familia-e-sucessoes" },
      { slug: "consultoria-juridica" },
    ];
  }
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = await getAreaBySlug(slug);
  if (!area) return { title: "Área de Atuação" };
  return {
    title: `${area.title} | Kimberly Barreto Advocacia`,
    description: area.shortDescription || area.description?.slice(0, 160),
  };
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = await getAreaBySlug(slug);

  if (!area) {
    notFound();
  }

  return (
    <>
      <Section variant="dark">
        <Container>
          <h1 className="font-heading text-center text-4xl font-normal md:text-5xl">
            {area.title}
          </h1>
        </Container>
      </Section>

      <Section variant="white">
        <Container>
          <div className="mx-auto max-w-4xl">
            {area.image && (
              <div className="mb-12 aspect-video overflow-hidden rounded-lg">
                <Image
                  src={getStrapiMediaUrl((area.image as { url?: string })?.url)}
                  alt={area.title}
                  width={800}
                  height={450}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="prose prose-lg max-w-none font-body text-[var(--deep-olive)]">
              <RichText content={area.description} />
            </div>

            {area.servicesList && (
              <div className="mt-12">
                <h2 className="font-heading mb-6 text-2xl font-semibold">
                  O que inclui
                </h2>
                <RichText content={area.servicesList} />
              </div>
            )}

            {area.whenToSeek && (
              <div className="mt-12">
                <h2 className="font-heading mb-6 text-2xl font-semibold">
                  Quando procurar este serviço
                </h2>
                <RichText content={area.whenToSeek} />
              </div>
            )}

            {area.benefits && (
              <div className="mt-12">
                <h2 className="font-heading mb-6 text-2xl font-semibold">
                  Benefícios
                </h2>
                <RichText content={area.benefits} />
              </div>
            )}

            <div className="mt-12">
              <Button href="/contato">Informações de contato</Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
