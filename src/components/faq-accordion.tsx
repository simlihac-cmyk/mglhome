"use client";

import * as Accordion from "@radix-ui/react-accordion";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <Accordion.Root className="space-y-4" collapsible type="single">
      {items.map((item, index) => (
        <Accordion.Item
          key={`${item.question}-${index}`}
          className="surface-card overflow-hidden rounded-3xl"
          value={`item-${index}`}
        >
          <Accordion.Header>
            <Accordion.Trigger className="focus-ring flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[0.98rem] font-semibold tracking-[-0.01em] text-[var(--color-ink)]">
              <span>{item.question}</span>
              <span aria-hidden="true" className="text-[var(--color-crimson)]">
                +
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="body-copy px-6 pb-6 text-[color:var(--color-body)]">
            {item.answer}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
