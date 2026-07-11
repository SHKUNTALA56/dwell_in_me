"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type FAQ = {
  question: string;
  answer: string;
};

type FAQListProps = {
  items: FAQ[];
  className?: string;
};

export function FAQList({ items, className }: FAQListProps) {
  return (
    <Accordion.Root
      type="single"
      collapsible
      className={cn("grid gap-3", className)}
    >
      {items.map((item) => (
        <Accordion.Item
          key={item.question}
          value={item.question}
          className="rounded-md border border-border bg-card"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-serif text-xl outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary">
              {item.question}

              <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-data-[state=open]:rotate-180" />
            </Accordion.Trigger>
          </Accordion.Header>

          <Accordion.Content className="overflow-hidden px-5 text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="pb-5 leading-7">{item.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}