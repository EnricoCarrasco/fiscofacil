import Image from "next/image";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

const infoLinks = [
  "Abertura de empresa",
  "Contabilidade online",
  "Migração de MEI",
  "Troca de contador",
  "Planejamento tributário",
];

const utilLinks = [
  "Blog",
  "Materiais gratuitos",
  "Termos de uso",
  "Política de privacidade",
  "Trabalhe conosco",
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer id="contato" className="bg-primary-blue pt-16 pb-8 text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="Fisco Fácil" width={40} height={40} className="h-9 w-auto" />
              <span className="text-lg font-bold">Fisco Fácil</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Contabilidade online completa para sua empresa. Da abertura do CNPJ até a gestão
              contábil do dia a dia, conte com a Fisco Fácil.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white/60 transition-colors hover:bg-accent-green hover:text-white"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-accent-green">Informações</h4>
            <ul className="mt-4 space-y-3">
              {infoLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-white/60 transition-colors hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-accent-green">Links úteis</h4>
            <ul className="mt-4 space-y-3">
              {utilLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-white/60 transition-colors hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-accent-green">Contato</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li>contato@fiscofacil.com.br</li>
              <li>(11) 99999-9999</li>
              <li>São Paulo, SP - Brasil</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} Fisco Fácil Contabilidade. Todos os direitos reservados.</p>
          <p className="mt-2">
            CNPJ: 00.000.000/0001-00 | CRC: SP-000000/O-0
          </p>
        </div>
      </div>
    </footer>
  );
}
