import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";
import { articles } from "@/data/site";

export default function ArticlesPage() {
  return (
    <PageShell
      eyebrow="Articles"
      title="Biblical reflections for quiet, faithful growth."
      description="Thoughtful writing on Scripture, suffering, discipleship, prayer, and abiding in Christ."
    >
      <section className="container-shell py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.title}
              className="overflow-hidden rounded-md border border-border bg-card"
            >
              <Image
                src={article.image}
                alt={article.title}
                width={900}
                height={620}
                className="aspect-[1.45/1] h-auto w-full object-cover"
              />

              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  {article.category} · {article.date}
                </p>

                <h2 className="mt-3 font-serif text-2xl leading-tight">
                  {article.title}
                </h2>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {article.excerpt}
                </p>

                <Button variant="ghost" className="mt-4 px-0">
                  Read article
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}