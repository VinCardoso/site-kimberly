import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export const metadata = {
  title: "Política de Privacidade | Kimberly Barreto Advocacia",
  description: "Política de privacidade e proteção de dados.",
};

export default function PoliticaPrivacidadePage() {
  return (
    <Section variant="white">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h1 className="font-heading mb-8 text-3xl font-normal">
            Política de Privacidade
          </h1>
          <div className="prose prose-lg max-w-none font-body text-[var(--deep-olive)]">
            <p>
              Esta página será preenchida com a política de privacidade do
              escritório, em conformidade com a LGPD (Lei Geral de Proteção de
              Dados).
            </p>
            <p className="mt-4">
              Os dados coletados através do formulário de contato serão
              utilizados exclusivamente para responder às solicitações e manter
              comunicação com os interessados.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
