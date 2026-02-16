import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getArticleBySlug,
  getArticles,
  getStrapiMediaUrl,
} from "@/lib/strapi";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { RichText } from "@/components/RichText";
import { Button } from "@/components/ui/Button";

export async function generateStaticParams() {
  const { articles } = await getArticles({ pageSize: 50 });
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Artigo" };
  return {
    title: `${article.title} | Kimberly Barreto Advocacia`,
    description: article.summary,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const { articles: related } = await getArticles({ pageSize: 4 });
  const relatedArticles = related
    .filter((a) => a.documentId !== article.documentId)
    .slice(0, 3);

  const publishedDate = article.publishedAt || article.createdAt;

  return (
    <>
      <Section variant="dark">
        <Container>
          <div className="mx-auto max-w-3xl">
            {article.category && (
              <Link
                href={`/blog?category=${article.category.slug}`}
                className="inline-block rounded bg-[var(--emerald-shadow)]/30 px-3 py-1 font-body text-sm text-[var(--cream-clean)] hover:bg-[var(--emerald-shadow)]/50"
              >
                {article.category.name}
              </Link>
            )}
            <h1 className="font-heading mt-4 text-3xl font-normal md:text-4xl lg:text-5xl">
              {article.title}
            </h1>
            <div className="mt-6 flex flex-wrap gap-4 font-body text-sm text-[var(--cream-clean)]/80">
              <span>
                {new Date(publishedDate).toLocaleDateString("pt-BR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              {article.readingTime && (
                <span>Leitura: {article.readingTime} min</span>
              )}
              {article.author && <span>Por {article.author}</span>}
            </div>
          </div>
        </Container>
      </Section>

      <Section variant="white">
        <Container>
          <article className="mx-auto max-w-3xl">
            {article.coverImage?.url && (
              <div className="mb-12 aspect-video overflow-hidden rounded-lg">
                <Image
                  src={getStrapiMediaUrl(article.coverImage)}
                  alt={article.title}
                  width={800}
                  height={450}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="prose prose-lg max-w-none">
              <RichText content={article.content} />
            </div>

            <div className="mt-12 rounded-lg bg-[var(--cream-clean)] p-6">
              <h3 className="font-heading text-lg font-semibold text-[var(--deep-olive)]">
                Sobre a autora
              </h3>
              <p className="mt-2 font-body text-[var(--deep-olive)]">
                Dra. Kimberly Barreto atua em Direito de Família e Sucessões.
                Mais informações em{" "}
                <Link
                  href="/nossa-essencia"
                  className="text-[var(--emerald-shadow)] underline"
                >
                  Nossa Essência
                </Link>
                .
              </p>
            </div>

            {relatedArticles.length > 0 && (
              <div className="mt-16">
                <h2 className="font-heading mb-8 text-2xl font-semibold">
                  Artigos relacionados
                </h2>
                <ul className="space-y-4">
                  {relatedArticles.map((a) => (
                    <li key={a.documentId}>
                      <Link
                        href={`/blog/${a.slug}`}
                        className="font-body text-[var(--emerald-shadow)] hover:underline"
                      >
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-12">
              <Button href="/blog">Voltar ao blog</Button>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}
