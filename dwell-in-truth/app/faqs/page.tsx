import { FAQList } from "@/components/site/faq-list";
import { PageShell } from "@/components/site/page-shell";
import { faqs } from "@/data/site";

export default function FAQsPage() {
  return (
    <PageShell
      eyebrow="FAQs"
      title="Answers to common questions."
      description="Helpful information about the ministry, resources, counselling pathways, and ways to connect."
    >
      <section className="container-shell py-16">
        <FAQList items={faqs} className="mx-auto max-w-3xl" />
      </section>
    </PageShell>
  );
}