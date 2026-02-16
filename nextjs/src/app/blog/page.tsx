import Image from "next/image";
import { getArticles, getStrapiMediaUrl } from "@/lib/strapi";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Conteúdo Jurídico | Kimberly Barreto Advocacia",
  description:
    "Artigos e informações sobre Direito das Famílias e Sucessões.",
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);
  const { articles, pagination } = await getArticles({ page, pageSize: 9 });
  const [featured, ...rest] = articles;

  return (
    <>
      <Section variant="dark">
        <Container>
          <h1 className="font-heading text-center text-4xl font-normal md:text-5xl">
            Conteúdo Jurídico
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-center font-body text-lg text-[var(--cream-clean)]/90">
            Informações e orientações sobre Direito das Famílias e Sucessões.
          </p>
        </Container>
      </Section>

      <Section variant="white">
        <Container>
          {featured ? (
            <Card href={`/blog/${featured.slug}`} className="mb-12">
              <div className="grid gap-8 md:grid-cols-2">
                {featured.coverImage?.url && (
                  <div className="aspect-video overflow-hidden rounded-lg md:aspect-square">
                    <Image
                      src={getStrapiMediaUrl(featured.coverImage)}
                      alt={featured.title}
                      width={600}
                      height={400}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div>
                  {featured.category && (
                    <span className="inline-block rounded bg-[var(--emerald-shadow)] px-3 py-1 font-body text-sm text-white">
                      {featured.category.name}
                    </span>
                  )}
                  <h2 className="font-heading mt-4 text-2xl font-semibold text-[var(--deep-olive)] md:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 font-body text-[var(--deep-olive)]/80">
                    {featured.summary}
                  </p>
                  <p className="mt-4 font-body text-sm text-[var(--deep-olive)]/60">
                    {featured.publishedAt
                      ? new Date(featured.publishedAt).toLocaleDateString(
                          "pt-BR"
                        )
                      : new Date(featured.createdAt).toLocaleDateString("pt-BR")}
                  </p>
                  <span className="mt-4 inline-block font-body text-sm text-[var(--emerald-shadow)]">
                    Ler artigo completo
                  </span>
                </div>
              </div>
            </Card>
          ) : null}

          {rest.length > 0 ? (
            <>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((article) => (
                  <Card key={article.documentId} href={`/blog/${article.slug}`}>
                    {article.coverImage?.url && (
                      <div className="-mx-6 -mt-6 mb-4 aspect-video overflow-hidden rounded-t-xl">
                        <Image
                          src={getStrapiMediaUrl(article.coverImage)}
                          alt={article.title}
                          width={400}
                          height={225}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    {article.category && (
                      <span className="inline-block rounded bg-[var(--emerald-shadow)]/20 px-2 py-0.5 font-body text-xs text-[var(--emerald-shadow)]">
                        {article.category.name}
                      </span>
                    )}
                    <h3 className="font-heading mt-2 text-lg font-semibold text-[var(--deep-olive)]">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 font-body text-sm text-[var(--deep-olive)]/80">
                      {article.summary}
                    </p>
                    <p className="mt-2 font-body text-xs text-[var(--deep-olive)]/60">
                      {article.publishedAt
                        ? new Date(article.publishedAt).toLocaleDateString(
                            "pt-BR"
                          )
                        : new Date(article.createdAt).toLocaleDateString(
                            "pt-BR"
                          )}
                    </p>
                    <span className="mt-4 inline-block font-body text-sm text-[var(--emerald-shadow)]">
                      Ler mais
                    </span>
                  </Card>
                ))}
              </div>

              {pagination.pageCount > 1 && (
                <div className="mt-12 flex justify-center gap-4">
                  {pagination.page > 1 && (
                    <Button
                      href={`/blog?page=${pagination.page - 1}`}
                      variant="outline"
                    >
                      Anterior
                    </Button>
                  )}
                  <span className="flex items-center font-body text-sm">
                    Página {pagination.page} de {pagination.pageCount}
                  </span>
                  {pagination.page < pagination.pageCount && (
                    <Button
                      href={`/blog?page=${pagination.page + 1}`}
                      variant="outline"
                    >
                      Próxima
                    </Button>
                  )}
                </div>
              )}
            </>
          ) : !featured ? (
            <p className="text-center font-body text-[var(--deep-olive)]/70">
              Em breve, novos artigos serão publicados.
            </p>
          ) : null}
        </Container>
      </Section>
    </>
  );
}
