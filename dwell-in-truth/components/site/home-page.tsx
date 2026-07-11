import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CirclePlay,
  Headphones,
  Quote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  articles,
  faqs,
  features,
  podcastEpisodes,
  quickLinks,
} from "@/data/site";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { FAQList } from "@/components/site/faq-list";
import { MotionSection } from "@/components/site/motion-section";

export function HomePage() {
  return (
    <main>
      <section className="container-shell grid min-h-[calc(100vh-5rem)] items-center gap-12 py-12 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <p className="editorial-kicker mb-5">Dwell in His truth</p>

          <h1 className="max-w-2xl font-serif text-5xl leading-[0.95] tracking-[-0.02em] text-foreground sm:text-6xl lg:text-7xl">
            Abide in Christ. Rooted in His Word.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            Helping believers dwell in God’s truth through biblical
            counselling, thoughtful reflections, and faithful teaching.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/articles">
                Explore Articles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>

            <Button asChild variant="outline" size="lg">
              <Link href="/podcast">
                <CirclePlay className="h-4 w-4" />
                Listen to Podcast
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-md border border-border bg-card shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1400&q=85"
              alt="An open Bible resting on a peaceful table"
              width={1400}
              height={1000}
              priority
              className="aspect-[1.16/1] object-cover"
            />
          </div>

          <div className="absolute -bottom-6 left-6 hidden max-w-xs rounded-md border border-border bg-card p-5 shadow-soft md:block">
            <Quote className="mb-3 h-5 w-5 text-primary" />
            <p className="font-serif text-xl leading-tight">
              “Let the word of Christ dwell in you richly.”
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Colossians 3:16
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border/70 bg-card/45 py-8">
        <div className="container-shell grid gap-4 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="flex gap-4 rounded-md border border-border bg-background/70 p-5"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-secondary">
                  <Icon className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <h2 className="font-serif text-xl">{feature.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="container-shell py-20">
        <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="editorial-kicker mb-3">Latest articles</p>
            <h2 className="font-serif text-4xl">Quiet words for the soul</h2>
          </div>

          <Button asChild variant="outline">
            <Link href="/articles">
              View all articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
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
                className="aspect-[1.45/1] object-cover"
              />

              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  {article.category} · {article.date}
                </p>

                <h3 className="mt-3 font-serif text-2xl leading-tight">
                  {article.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {article.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground/70">
              Podcast
            </p>

            <h2 className="font-serif text-4xl">
              The Truth That Steadies the Soul
            </h2>

            <p className="mt-4 max-w-md leading-7 text-primary-foreground/75">
              Conversations about faith, hurt, healing, and walking with God in
              the everyday.
            </p>

            <Button asChild variant="secondary" className="mt-7">
              <Link href="/podcast">
                <Headphones className="h-4 w-4" />
                Listen now
              </Link>
            </Button>
          </div>

          <div className="grid gap-3">
            {podcastEpisodes.map((episode, index) => (
              <div
                key={episode.title}
                className="flex items-center justify-between rounded-md border border-primary-foreground/15 bg-primary-foreground/8 p-5"
              >
                <div>
                  <p className="text-sm text-primary-foreground/60">
                    Episode {index + 1}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl">{episode.title}</h3>
                </div>

                <p className="text-sm text-primary-foreground/60">
                  {episode.duration}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell grid gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="editorial-kicker mb-3">FAQs</p>
          <h2 className="font-serif text-4xl">Questions, gently answered.</h2>

          <p className="mt-4 max-w-md leading-7 text-muted-foreground">
            Clear responses for common questions about the ministry, biblical
            encouragement, and ways to connect.
          </p>
        </div>    
        <FAQList items={faqs} />
      </section>

      <section className="container-shell pb-20">
        <div className="grid gap-5 md:grid-cols-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-md border border-border bg-card p-6"
              >
                <Icon className="mb-5 h-6 w-6 text-primary" />
                <h2 className="font-serif text-2xl">{item.title}</h2>
                <p className="mt-2 leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-8">
          <NewsletterForm />
        </div>
      </section>
    </main>
  );
}