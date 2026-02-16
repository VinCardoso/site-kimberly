import Image from "next/image";
import { getHome, getAreas, getDifferentials, getArticles, getStrapiMediaUrl } from "@/lib/strapi";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { HeroHome } from "@/components/HeroHome";

export default async function HomePage() {
  const [home, areas, differentials, { articles }] = await Promise.all([
    getHome(),
    getAreas(),
    getDifferentials(),
    getArticles({ pageSize: 3 }),
  ]);

  const presentationText =
    home?.presentationText ??
    "O escritório Kimberly Barreto Advocacia é especializado em Direito das Famílias e Sucessões, com foco em soluções personalizadas e atendimento humanizado.";
  const ctaText =
    home?.ctaText ??
    "O escritório está à disposição para esclarecer dúvidas e avaliar casos relacionados a Direito de Família e Sucessões. Os canais de contato estão disponíveis.";

  return (
    <>
      <HeroHome />

      <Section variant="white">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-body text-lg leading-relaxed">
              {typeof presentationText === "string"
                ? presentationText
                : "O escritório Kimberly Barreto Advocacia é especializado em Direito das Famílias e Sucessões."}
            </p>
            <Button href="/nossa-essencia" className="mt-6">
              Saiba mais
            </Button>
          </div>
        </Container>
      </Section>

      <Section variant="cream">
        <Container>
          <h2 className="font-heading mb-12 text-center text-3xl font-normal md:text-4xl">
            Áreas de Atuação
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(areas.length > 0 ? areas : getPlaceholderAreas()).map((area) => (
              <Card key={area.slug} href={`/areas/${area.slug}`}>
                <h3 className="font-heading text-xl font-semibold text-[var(--deep-olive)]">
                  {area.title}
                </h3>
                <p className="mt-2 font-body text-sm text-[var(--deep-olive)]/80">
                  {area.shortDescription || area.description?.slice(0, 100) + "..."}
                </p>
                <span className="mt-4 inline-block font-body text-sm text-[var(--emerald-shadow)]">
                  Saiba mais
                </span>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/areas">Ver todas as áreas</Button>
          </div>
        </Container>
      </Section>

      <Section variant="dark">
        <Container>
          <h2 className="font-heading mb-12 text-center text-3xl font-normal md:text-4xl">
            Por que escolher Kimberly Barreto Advocacia
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {(differentials.length > 0 ? differentials : getPlaceholderDifferentials()).map(
              (d, i) => (
                <div key={i} className="text-center">
                  <h3 className="font-heading text-xl font-semibold">
                    {d.title}
                  </h3>
                  {d.description && (
                    <p className="mt-2 font-body text-sm opacity-90">
                      {d.description}
                    </p>
                  )}
                </div>
              )
            )}
          </div>
        </Container>
      </Section>

      <Section variant="white">
        <Container>
          <h2 className="font-heading mb-12 text-center text-3xl font-normal md:text-4xl">
            Últimos Artigos
          </h2>
          {articles.length > 0 ? (
            <>
              <div className="grid gap-8 md:grid-cols-3">
                {articles.map((article) => (
                  <Card key={article.documentId} href={`/blog/${article.slug}`}>
                    {article.coverImage?.url && (
                      <div className="-mx-6 -mt-6 mb-4 aspect-video overflow-hidden rounded-t-xl">
                        <Image
                          src={getStrapiMediaUrl(article.coverImage.url)}
                          alt={article.title}
                          width={400}
                          height={225}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <h3 className="font-heading text-lg font-semibold text-[var(--deep-olive)]">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 font-body text-sm text-[var(--deep-olive)]/80">
                      {article.summary}
                    </p>
                    <span className="mt-4 inline-block font-body text-sm text-[var(--emerald-shadow)]">
                      Ler mais
                    </span>
                  </Card>
                ))}
              </div>
              <div className="mt-10 text-center">
                <Button href="/blog">Ver todos os artigos</Button>
              </div>
            </>
          ) : (
            <p className="text-center font-body text-[var(--deep-olive)]/70">
              Em breve, novos artigos serão publicados.
            </p>
          )}
        </Container>
      </Section>

      <Section variant="cream">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading mb-6 text-2xl font-normal md:text-3xl">
              Contato
            </h2>
            <p className="font-body leading-relaxed text-[var(--deep-olive)]">
              {typeof ctaText === "string" ? ctaText : "O escritório está à disposição para esclarecer dúvidas."}
            </p>
            <Button href="/contato" variant="filled" className="mt-8">
              Informações de contato
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

function getPlaceholderAreas() {
  return [
    { slug: "direito-de-familia", title: "Direito de Família", shortDescription: "Divórcio, guarda, pensão alimentícia e mais.", description: "" },
    { slug: "direito-das-sucessoes", title: "Direito das Sucessões", shortDescription: "Inventário, planejamento sucessório e testamento.", description: "" },
    { slug: "direito-internacional", title: "Direito Internacional", shortDescription: "Casos com elemento internacional.", description: "" },
    { slug: "consultoria-juridica", title: "Consultoria Jurídica", shortDescription: "Orientação preventiva e pareceres.", description: "" },
  ];
}

function getPlaceholderDifferentials() {
  return [
    { title: "Atendimento humanizado", description: "Cada caso recebe atenção especializada." },
    { title: "Experiência em Direito de Família", description: "Especialização consolidada na área." },
    { title: "Soluções personalizadas", description: "Abordagem adaptada às suas necessidades." },
    { title: "Acompanhamento próximo", description: "Suporte durante todo o processo." },
  ];
}
