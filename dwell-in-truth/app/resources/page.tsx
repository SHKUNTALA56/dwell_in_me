import { BookMarked, Download, FileText, HeartHandshake } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";

const resources = [
  {
    title: "Prayer Journal Guide",
    type: "PDF Guide",
    description:
      "A simple weekly rhythm for prayer, reflection, confession, and gratitude.",
    icon: FileText,
  },
  {
    title: "Scripture for Anxiety",
    type: "Reading Plan",
    description:
      "Selected passages for meditating on God’s nearness in fear and uncertainty.",
    icon: BookMarked,
  },
  {
    title: "Counselling Preparation",
    type: "Worksheet",
    description:
      "A thoughtful tool to help you name what is heavy before seeking care.",
    icon: HeartHandshake,
  },
];

export default function ResourcesPage() {
  return (
    <PageShell
      eyebrow="Resources"
      title="Tools for prayer, study, and restoration."
      description="Curated resources to help you return to Scripture and walk with Christ in ordinary life."
    >
      <section className="container-shell py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {resources.map((resource) => {
            const Icon = resource.icon;

            return (
              <article
                key={resource.title}
                className="rounded-md border border-border bg-card p-6"
              >
                <Icon className="mb-5 h-7 w-7 text-primary" />

                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  {resource.type}
                </p>

                <h2 className="mt-3 font-serif text-2xl">
                  {resource.title}
                </h2>

                <p className="mt-3 leading-7 text-muted-foreground">
                  {resource.description}
                </p>

                <Button variant="outline" className="mt-6">
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </article>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}