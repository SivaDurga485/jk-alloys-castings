import { MessageCircle, Phone } from "lucide-react";
import { company, phoneLinks } from "../data/company";
import { scrollToId } from "../lib/scroll";
import { Container } from "./ui/Container";

const LINKS = [
  { id: "about", label: "About" },
  { id: "products", label: "Products" },
  { id: "facilities", label: "Facilities" },
  { id: "why-us", label: "Why Us" },
  { id: "contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-iron/40 pt-16 pb-8">
      <Container>
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <span className="font-display text-xl font-extrabold uppercase tracking-tight text-white">
              {company.shortName}
            </span>
            <p className="mt-3 max-w-xs text-sm text-steel">
              {company.businessType} of Aluminium, Stainless Steel and Gunmetal castings, based in{" "}
              {company.location.display}.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-temper">Quick links</h4>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToId(link.id)}
                    className="text-sm text-steel transition-colors hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-temper">Contact</h4>
            <div className="mt-4 space-y-2.5 text-sm text-steel">
              <div>{company.location.display}</div>
              <div>
                {company.contactPerson}, {company.contactRole}
              </div>
              <a href={phoneLinks.tel} className="flex items-center gap-2 hover:text-white">
                <Phone className="h-3.5 w-3.5" /> {company.phone.display}
              </a>
              <a
                href={phoneLinks.whatsapp("Hi, I'd like to enquire about your castings.")}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center gap-3 border-t border-white/5 pt-6 text-xs text-steel sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </span>
          <span className="font-mono uppercase tracking-[0.15em]">
            Founded {company.founded} · {company.location.state}, India
          </span>
        </div>
      </Container>
    </footer>
  );
}
