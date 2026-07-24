import { Link } from "@tanstack/react-router";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function NotFound({ children }: { children?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-lg space-y-4 px-4 py-20 text-center">
      <div className="text-muted-foreground">
        {children || <p>The page you are looking for does not exist.</p>}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => window.history.back()}
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          Go back
        </button>
        <Link to="/" className={cn(buttonVariants())}>
          Home
        </Link>
      </div>
    </div>
  );
}
