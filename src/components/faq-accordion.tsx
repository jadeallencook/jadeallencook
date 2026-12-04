import type { ReactNode } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

// Visible marker for an answer Jade still needs to decide. Same look as
// placeholder.astro. Remove every use before the page goes live.
function Placeholder({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded-sm bg-yellow-200 px-1 font-semibold text-black">
      {children}
    </mark>
  );
}

const faqs: Array<{ id: string; question: string; answer: ReactNode }> = [
  { id: 'techy', question: 'Do I need to be techy?', answer: 'No.' },
  {
    id: 'cost',
    question: 'What does it cost?',
    answer:
      "Setups start at $1,950, plus a monthly plan. You'll get a fixed price after a free 15-minute call.",
  },
  {
    id: 'data',
    question: 'Is my client data safe?',
    answer: <Placeholder>[DATA ANSWER: to agree on]</Placeholder>,
  },
  {
    id: 'guarantee',
    question: "What if it doesn't save me time?",
    answer: <Placeholder>[GUARANTEE: Jade decides]</Placeholder>,
  },
  {
    id: 'robot',
    question: 'Will it sound like a robot?',
    answer: "It's set up in your voice, and you approve what goes out.",
  },
];

export function FaqAccordion() {
  return (
    <Accordion className="max-w-3xl">
      {faqs.map((faq) => (
        <AccordionItem key={faq.id} value={faq.id}>
          <AccordionTrigger className="text-base">{faq.question}</AccordionTrigger>
          <AccordionContent className="text-base">
            <p>{faq.answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
