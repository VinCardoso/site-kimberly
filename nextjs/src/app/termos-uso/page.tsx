import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export const metadata = {
  title: "Termos de Uso | Kimberly Barreto Advocacia",
  description: "Termos de uso do site.",
};

export default function TermosUsoPage() {
  return (
    <Section variant="white">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h1 className="font-heading mb-8 text-3xl font-normal">
            Termos de Uso
          </h1>
          <div className="prose prose-lg max-w-none font-body text-[var(--deep-olive)]">
            <p>
              Esta página será preenchida com os termos de uso do site.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
