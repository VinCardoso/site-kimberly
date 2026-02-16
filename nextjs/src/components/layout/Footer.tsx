import Link from "next/link";
import { TransitionLink } from "@/components/TransitionLink";
import Image from "next/image";

const footerLinks = [
  { href: "/", label: "Início" },
  { href: "/nossa-essencia", label: "Nossa Essência" },
  { href: "/areas", label: "Áreas de Atuação" },
  { href: "/blog", label: "Conteúdo Jurídico" },
  { href: "/contato", label: "Contato" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--deep-olive)] text-[var(--cream-clean)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/logo-bege.svg"
              alt="Kimberly Barreto Advocacia"
              width={200}
              height={78}
              className="mb-4 h-14 w-auto opacity-90"
            />
            <p className="font-body text-sm opacity-80">
              Direito de Família e Sucessões
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-heading text-sm font-semibold">
              Navegação
            </h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <TransitionLink
                    href={link.href}
                    className="font-body text-sm transition hover:text-white hover:underline"
                  >
                    {link.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-heading text-sm font-semibold">
              Contato
            </h3>
            <p className="font-body text-sm opacity-90">
              O escritório está à disposição para esclarecer dúvidas.
            </p>
            <p className="mt-2 font-body text-sm">
              Consulte a página de{" "}
              <TransitionLink
                href="/contato"
                className="underline hover:text-white"
              >
                Contato
              </TransitionLink>{" "}
              para informações.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-heading text-sm font-semibold">
              Informações
            </h3>
            <p className="font-body text-sm opacity-70">
              Kimberly Barreto Advocacia
            </p>
            <p className="mt-1 font-body text-sm opacity-70">
              © {currentYear} Todos os direitos reservados
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--emerald-shadow)]/30 pt-8">
          <p className="text-center font-body text-sm opacity-70">
            <Link href="/politica-privacidade" className="hover:underline">
              Política de Privacidade
            </Link>
            {" · "}
            <Link href="/termos-uso" className="hover:underline">
              Termos de Uso
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
