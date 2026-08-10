import { Link } from "@tanstack/react-router";
import { MenuIcon } from "lucide-react";
import { ModeToggle } from "@/components/theme/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { nav, site } from "@/content/sections";
import { cn } from "@/lib/utils";

function NavLinks({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className={cn("flex items-center gap-7 text-sm", className)}>
      {nav.links.map((link) => {
        const classNameLink =
          "text-muted-foreground transition-colors hover:text-foreground";
        if (link.href === "/pricing") {
          return (
            <Link
              key={link.href}
              to="/pricing"
              className={classNameLink}
              onClick={onNavigate}
            >
              {link.label}
            </Link>
          );
        }
        return (
          <a
            key={link.href}
            href={link.href}
            className={classNameLink}
            onClick={onNavigate}
          >
            {link.label}
          </a>
        );
      })}
    </nav>
  );
}

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/86 backdrop-blur-md">
      <div className="page-container flex h-(--header-height) items-center justify-between gap-6">
        <Link
          to="/"
          className="font-display text-lg font-semibold tracking-tight text-foreground"
        >
          {site.name}
        </Link>

        <NavLinks className="hidden lg:flex" />

        <div className="hidden items-center gap-2 lg:flex">
          <ModeToggle />
          <a
            href={nav.secondaryCta.href}
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            {nav.secondaryCta.label}
          </a>
          <a
            href={nav.primaryCta.href}
            className={cn(buttonVariants({ size: "sm" }))}
          >
            {nav.primaryCta.label}
          </a>
        </div>

        <Sheet>
          <SheetTrigger
            className={cn(
              buttonVariants({ variant: "outline", size: "icon-sm" }),
              "lg:hidden",
            )}
            aria-label="Open menu"
          >
            <MenuIcon />
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(20rem,100vw)] gap-0 p-0">
            <SheetHeader className="border-b px-5 py-4 text-left">
              <SheetTitle className="font-display text-base font-semibold">
                {site.name}
              </SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-6 px-5 py-6">
              <NavLinks className="flex-col items-start gap-4 text-base" />
              <div className="flex justify-end">
                <ModeToggle />
              </div>
              <div className="flex flex-col gap-2">
                <a
                  href={nav.secondaryCta.href}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "w-full",
                  )}
                >
                  {nav.secondaryCta.label}
                </a>
                <a
                  href={nav.primaryCta.href}
                  className={cn(buttonVariants(), "w-full")}
                >
                  {nav.primaryCta.label}
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
