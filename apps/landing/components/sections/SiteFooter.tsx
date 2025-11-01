import Link from "next/link";
import { copy } from "@copy";

export function SiteFooter() {
  const footer = copy.footer;

  return (
    <footer className="bg-neutral-900 text-neutral-100" id="footer">
      <div className="container-responsive py-16">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold text-white">{footer.headline}</h2>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="https://oredu.dev/docs"
                className="rounded-full bg-white px-5 py-3 text-sm font-medium text-neutral-900 transition hover:-translate-y-0.5"
              >
                {footer.docLabel}
              </Link>
              <Link
                href="https://github.com/oredu/oredu-library"
                className="rounded-full border border-white/40 px-5 py-3 text-sm font-medium text-white transition hover:border-white hover:-translate-y-0.5"
              >
                {footer.githubLabel}
              </Link>
              <Link
                href="#lead-form"
                className="rounded-full border border-white/40 px-5 py-3 text-sm font-medium text-white transition hover:border-white hover:-translate-y-0.5"
              >
                {footer.contactLabel}
              </Link>
            </div>
          </div>
          <div>
            <nav aria-label="Links úteis">
              <ul className="grid gap-3 text-sm text-neutral-300">
                {footer.links.map((link) => (
                  <li key={link.href}>
                    <Link className="hover:text-white" href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <p className="mt-10 text-xs text-neutral-500">{footer.legal}</p>
      </div>
    </footer>
  );
}
