import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq } from "@/content/sections";

export function FaqSection() {
  return (
    <section id="faq" className="section-y">
      <div className="page-container">
        <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-3 text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-ring uppercase">
            FAQ
          </p>
          <h2 className="text-balance text-[clamp(1.625rem,3.2vw,2.375rem)] font-light tracking-[-0.015em]">
            {faq.heading}
          </h2>
          <p className="text-base text-muted-foreground sm:text-lg">
            {faq.subhead}
          </p>
        </div>

        <Accordion
          className="mx-auto max-w-2xl rounded-2xl border border-border/80 bg-card px-5 ring-hairline sm:px-6"
          defaultValue={[faq.items[0]?.question]}
        >
          {faq.items.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger className="py-4 text-[0.9375rem] font-semibold hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
