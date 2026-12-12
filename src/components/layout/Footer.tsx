import Link from "next/link";
import { site } from "@/data/site";
import { FooterWordmark } from "./FooterWordmark";

export function Footer() {
  const year = new Date().getFullYear();
  const links = [
    ...site.footerLinks,
    { label: "LinkedIn", href: site.socials.linkedin },
    { label: "GitHub", href: site.socials.github },
  ];
  return (
    <footer className="border-line bg-bg relative overflow-hidden border-t pt-20 md:pt-24">
      <div className="container-site relative">
        <p className="eyebrow text-gold text-[11px]">{site.tagline}</p>
      </div>

      <FooterWordmark text={site.wordmark} />

      <div className="container-site text-muted relative flex flex-col gap-4 py-8 text-xs md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {site.name}.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => {
            const external = l.href.startsWith("http");
            return (
              <Link
                key={l.label}
                href={l.href}
                className="hover:text-gold transition-colors"
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
