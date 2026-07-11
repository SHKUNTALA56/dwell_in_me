import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";

type PageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
};

export function PageShell({
  eyebrow,
  title,
  description,
  children,
}: PageShellProps) {
  return (
    <>
      <Header />

      <main>
        <section className="border-b border-border bg-card/40 py-16">
          <div className="container-shell">
            <p className="editorial-kicker mb-4">{eyebrow}</p>

            <h1 className="max-w-3xl font-serif text-5xl leading-tight tracking-[-0.02em] md:text-6xl">
              {title}
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
              {description}
            </p>
          </div>
        </section>

        {children}
      </main>

      <Footer />
    </>
  );
}