import { Link } from "@tanstack/react-router";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { cn } from "@/lib/utils";

export function NotFound({ children }: { children?: React.ReactNode }) {
  return (
    <div className="page-container flex justify-center py-24">
      <Empty className="max-w-md border border-border/80 bg-card ring-hairline">
        <EmptyHeader>
          <EmptyTitle className="font-display text-2xl font-light tracking-tight">
            Page not found
          </EmptyTitle>
          <EmptyDescription>
            {children || "The page you are looking for does not exist."}
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => window.history.back()}
            >
              Go back
            </Button>
            <Link to="/" className={cn(buttonVariants())}>
              Home
            </Link>
          </div>
        </EmptyContent>
      </Empty>
    </div>
  );
}
