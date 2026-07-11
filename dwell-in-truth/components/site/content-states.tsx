import { BookOpen, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
};

export function EmptyState({
  title,
  description,
  actionLabel = "Explore resources",
}: EmptyStateProps) {
  return (
    <div className="rounded-md border border-dashed border-border bg-card p-10 text-center">
      <div className="mx-auto mb-5 grid h-12 w-12 place-items-center rounded-md bg-secondary text-primary">
        <BookOpen className="h-5 w-5" />
      </div>

      <h2 className="font-serif text-2xl">{title}</h2>

      <p className="mx-auto mt-3 max-w-md leading-7 text-muted-foreground">
        {description}
      </p>

      <Button className="mt-6" variant="outline">
        {actionLabel}
      </Button>
    </div>
  );
}

export function LoadingState() {
  return (
    <div className="grid min-h-64 place-items-center rounded-md border border-border bg-card">
      <div className="flex items-center gap-3 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
        <span className="text-sm">Loading ministry content...</span>
      </div>
    </div>
  );
}

export function ArticleSkeletonGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="overflow-hidden rounded-md border border-border bg-card"
        >
          <div className="aspect-[1.45/1] animate-pulse bg-muted" />

          <div className="space-y-3 p-5">
            <div className="h-3 w-24 animate-pulse rounded bg-muted" />
            <div className="h-6 w-4/5 animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}