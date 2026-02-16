import { getGlobal } from "@/lib/strapi";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/ContactForm";

export const metadata = {
  title: "Contato | Kimberly Barreto Advocacia",
  description:
    "Entre em contato com o escritório Kimberly Barreto Advocacia. Telefone, WhatsApp e formulário disponíveis.",
};

async function getContactPage() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"}/api/contact`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export default async function ContatoPage() {
  const [global, contact] = await Promise.all([
    getGlobal(),
    getContactPage(),
  ]);

  return (
    <>
      <Section variant="dark">
        <Container>
          <h1 className="font-heading text-center text-4xl font-normal md:text-5xl">
            Contato
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-center font-body text-lg text-[var(--cream-clean)]/90">
            O escritório está à disposição para esclarecer dúvidas e avaliar
            casos.
          </p>
        </Container>
      </Section>

      <Section variant="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-heading mb-6 text-2xl font-semibold">
                Informações de Contato
              </h2>
              {global ? (
                <div className="space-y-4 font-body text-[var(--deep-olive)]">
                  {global.address && (
                    <p>
                      <strong>Endereço:</strong>
                      <br />
                      {global.address}
                    </p>
                  )}
                  {global.phone && (
                    <p>
                      <strong>Telefone:</strong>{" "}
                      <a
                        href={`tel:${global.phone.replace(/\D/g, "")}`}
                        className="text-[var(--emerald-shadow)] hover:underline"
                      >
                        {global.phone}
                      </a>
                    </p>
                  )}
                  {global.whatsapp && (
                    <p>
                      <strong>WhatsApp:</strong>{" "}
                      <a
                        href={`https://wa.me/${global.whatsapp.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--emerald-shadow)] hover:underline"
                      >
                        {global.whatsapp}
                      </a>
                    </p>
                  )}
                  {global.email && (
                    <p>
                      <strong>E-mail:</strong>{" "}
                      <a
                        href={`mailto:${global.email}`}
                        className="text-[var(--emerald-shadow)] hover:underline"
                      >
                        {global.email}
                      </a>
                    </p>
                  )}
                  {global.schedule && (
                    <p>
                      <strong>Horário:</strong> {global.schedule}
                    </p>
                  )}
                  {global.oab && (
                    <p className="text-sm opacity-80">OAB: {global.oab}</p>
                  )}
                </div>
              ) : (
                <p className="font-body text-[var(--deep-olive)]/70">
                  Preencha os dados de contato no painel do Strapi (Global).
                </p>
              )}

              {global?.googleMapsEmbed && (
                <div
                  className="mt-8 aspect-video overflow-hidden rounded-lg"
                  dangerouslySetInnerHTML={{
                    __html: global.googleMapsEmbed,
                  }}
                />
              )}
            </div>

            <div>
              <h2 className="font-heading mb-6 text-2xl font-semibold">
                Formulário de Contato
              </h2>
              <p className="mb-6 font-body text-[var(--deep-olive)]">
                Para entrar em contato com o escritório, preencha o formulário
                abaixo ou utilize as informações ao lado.
              </p>
              <ContactForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
