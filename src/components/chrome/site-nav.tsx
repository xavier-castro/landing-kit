import { Link } from "@tanstack/react-router";
import { buttonVariants } from "@/components/ui/button";
import { nav, site } from "@/content/sections";
import { cn } from "@/lib/utils";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4">
        <Link to="/" className="font-semibold tracking-tight">
          {site.name}
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {nav.links.map((link) => {
            const className = cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "text-muted-foreground",
            );
            // Hash anchors and external/mailto stay plain <a>; typed routes use Link.
            if (link.href === "/pricing") {
              return (
                <Link key={link.href} to="/pricing" className={className}>
                  {link.label}
                </Link>
              );
            }
            return (
              <a key={link.href} href={link.href} className={className}>
                {link.label}
              </a>
            );
          })}
          <a
            href={nav.primaryCta.href}
            className={cn(buttonVariants({ size: "sm" }), "ml-1")}
          >
            {nav.primaryCta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
