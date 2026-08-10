import { Separator } from "@/components/ui/separator";
import { footer, site } from "@/content/sections";

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="page-container flex flex-col gap-10 py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
          <div className="flex max-w-sm flex-col gap-3">
            <p className="font-display text-lg font-semibold tracking-tight">
              {site.name}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {footer.blurb}
            </p>
          </div>

          {footer.columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                {column.title}
              </p>
              <ul className="flex flex-col gap-2.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <a
                      href={link.href}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator />

        <div className="flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Built for client work.
          </p>
          <ul className="flex flex-wrap gap-4">
            {footer.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
