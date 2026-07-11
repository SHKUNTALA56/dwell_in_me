import { Gift, HeartHandshake, ShieldCheck, Sprout } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";

const givingReasons = [
  {
    title: "Make an Impact",
    description:
      "Help create gospel-centered articles, podcast episodes, and biblical resources.",
    icon: Sprout,
  },
  {
    title: "Sustain the Mission",
    description:
      "Support the ongoing ministry work needed to serve people with care.",
    icon: HeartHandshake,
  },
  {
    title: "Give with Confidence",
    description:
      "Backend payment processing will be added securely in a later phase.",
    icon: ShieldCheck,
  },
];

export default function GivePage() {
  return (
    <PageShell
      eyebrow="Give / Support"
      title="Partner with the ministry."
      description="Your generosity helps create thoughtful resources and gospel-centered encouragement for people who need truth and hope."
    >
      <section className="container-shell py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {givingReasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <article
                key={reason.title}
                className="rounded-md border border-border bg-card p-6"
              >
                <Icon className="mb-5 h-7 w-7 text-primary" />

                <h2 className="font-serif text-2xl">{reason.title}</h2>

                <p className="mt-3 leading-7 text-muted-foreground">
                  {reason.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 rounded-md border border-border bg-primary p-8 text-primary-foreground shadow-soft">
          <Gift className="mb-5 h-8 w-8" />

          <h2 className="font-serif text-4xl">Thank you.</h2>

          <p className="mt-4 max-w-2xl leading-7 text-primary-foreground/75">
            For now, this page is prepared for a secure giving integration.
            In the backend phase, we can connect Stripe, PayPal, M-Pesa, or
            another payment provider.
          </p>

          <Button variant="secondary" className="mt-7">
            Giving Coming Soon
          </Button>
        </div>
      </section>
    </PageShell>
  );
}