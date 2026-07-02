import { Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { FAQS } from "@/lib/content";

export default function FAQ() {
  return (
    <div className="mx-auto max-w-3xl">
      {FAQS.map((faq, i) => (
        <Reveal key={faq.question} delay={i * 0.04}>
          <details className="group mb-3 overflow-hidden rounded-card border border-line bg-white shadow-soft">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
              {faq.question}
              <Plus className="h-5 w-5 flex-none text-forest transition-transform duration-300 group-open:rotate-45" aria-hidden />
            </summary>
            <div className="px-6 pb-6 text-ink-soft">{faq.answer}</div>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
