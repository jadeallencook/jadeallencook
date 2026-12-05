import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

// Exported so the homepage's FAQPage JSON-LD uses the exact same text.
export const faqs: Array<{ id: string; question: string; answer: string }> = [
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
    answer:
      "Everything runs in accounts you own, on business plans that don't train AI on your data. I don't put sensitive things like Social Security numbers, bank details or case files into AI tools. When we're done, you remove my access with one click.",
  },
  {
    id: 'guarantee',
    question: "What if it doesn't save me time?",
    answer:
      "If the setup isn't saving you time after 30 days, I'll keep working on it at no charge until it does.",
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
          {/* Keep answers in the HTML while closed (and findable with
              Ctrl+F) so they match the FAQPage JSON-LD. */}
          <AccordionContent className="text-base" hiddenUntilFound>
            <p>{faq.answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
