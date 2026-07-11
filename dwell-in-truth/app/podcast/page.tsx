import { Headphones, PlayCircle } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";
import { podcastEpisodes } from "@/data/site";

export default function PodcastPage() {
  return (
    <PageShell
      eyebrow="Podcast"
      title="Conversations that steady the soul."
      description="Audio reflections on truth, healing, ordinary faithfulness, and walking with God in hidden places."
    >
      <section className="container-shell grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="rounded-md border border-border bg-primary p-7 text-primary-foreground shadow-soft">
          <Headphones className="mb-6 h-8 w-8" />

          <h2 className="font-serif text-3xl">
            The Truth That Steadies the Soul
          </h2>

          <p className="mt-4 leading-7 text-primary-foreground/75">
            Weekly conversations for anyone learning to rest in Christ, trust
            Scripture, and receive grace in real life.
          </p>

          <Button variant="secondary" className="mt-7">
            Subscribe
          </Button>
        </aside>

        <div className="grid gap-4">
          {podcastEpisodes.map((episode, index) => (
            <article
              key={episode.title}
              className="flex items-center justify-between gap-4 rounded-md border border-border bg-card p-5"
            >
              <div>
                <p className="text-sm text-muted-foreground">
                  Episode {index + 1}
                </p>

                <h2 className="mt-1 font-serif text-2xl">
                  {episode.title}
                </h2>

                <p className="mt-2 text-sm text-muted-foreground">
                  {episode.duration}
                </p>
              </div>

              <Button size="icon" aria-label={`Play ${episode.title}`}>
                <PlayCircle className="h-5 w-5" />
              </Button>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}