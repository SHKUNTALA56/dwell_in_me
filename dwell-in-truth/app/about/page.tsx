import Image from "next/image";
import { BookOpen, Heart, Leaf } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";

const values = [
  {
    title: "Scripture First",
    description:
      "The ministry begins with God’s Word and seeks to handle it with care, humility, and clarity.",
    icon: BookOpen,
  },
  {
    title: "Gentle Care",
    description:
      "We speak to weary hearts with patience, honesty, and compassion shaped by the gospel.",
    icon: Heart,
  },
  {
    title: "Quiet Growth",
    description:
      "Faithfulness often grows slowly. We make room for formation that is deep, rooted, and lasting.",
    icon: Leaf,
  },
];

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title="A ministry for rooted faith and tender hearts."
      description="Dwell in Truth exists to help believers abide in Christ through biblical encouragement, reflective writing, and faithful ministry resources."
    >
      <section className="container-shell grid gap-10 py-16 lg:grid-cols-[1fr_1fr]">
        <div className="overflow-hidden rounded-md border border-border bg-card shadow-soft">
          <Image
            src="/images/hero-bible.jpg"
            alt="Open Bible and quiet devotional setting"
            width={1100}
            height={900}
            className="aspect-[1.2/1] h-auto w-full object-cover"
          />
        </div>

        <div className="self-center">
          <p className="editorial-kicker mb-4">Our story</p>

          <h2 className="font-serif text-4xl leading-tight">
            We believe truth is not only studied. It is dwelt in.
          </h2>

          <p className="mt-5 leading-8 text-muted-foreground">
            This ministry was created for people who love Scripture, wrestle
            honestly with life, and need steady reminders of God’s presence,
            wisdom, and care.
          </p>

          <p className="mt-4 leading-8 text-muted-foreground">
            Through articles, podcast conversations, resources, and future
            counselling pathways, Dwell in Truth helps believers move toward
            Christ with clarity and hope.
          </p>
        </div>
      </section>

      <section className="container-shell pb-16">
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={value.title}
                className="rounded-md border border-border bg-card p-6"
              >
                <Icon className="mb-5 h-6 w-6 text-primary" />

                <h2 className="font-serif text-2xl">{value.title}</h2>

                <p className="mt-3 leading-7 text-muted-foreground">
                  {value.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}