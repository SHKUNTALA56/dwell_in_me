import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";
import { PageShell } from "@/components/site/page-shell";

const contactMethods = [
  {
    label: "Email",
    value: "hello@dwellintruth.org",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+254 700 000 000",
    icon: Phone,
  },
  {
    label: "Location",
    value: "Nairobi, Kenya",
    icon: MapPin,
  },
  {
    label: "Prayer",
    value: "Send a prayer request",
    icon: MessageCircle,
  },
];

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="We would love to hear from you."
      description="Reach out for ministry questions, prayer requests, speaking invitations, or support."
    >
      <section className="container-shell grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="grid gap-4">
          {contactMethods.map((method) => {
            const Icon = method.icon;

            return (
              <article
                key={method.label}
                className="flex gap-4 rounded-md border border-border bg-card p-5"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-secondary">
                  <Icon className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">
                    {method.label}
                  </p>
                  <h2 className="font-serif text-xl">{method.value}</h2>
                </div>
              </article>
            );
          })}
        </div>

        <ContactForm />
      </section>
    </PageShell>
  );
}