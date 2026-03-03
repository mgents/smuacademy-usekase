import { Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface PrerequisitesProps {
  items: string[];
}

export function Prerequisites({ items }: PrerequisitesProps) {
  return (
    <section className="py-12">
      <ScrollReveal>
        <SectionHeading title="Prerequisites" />
      </ScrollReveal>
      <ScrollReveal delay={100}>
        <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-6">
          <div className="flex gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-info-500" />
            <div className="space-y-2">
              {items.map((item, i) => (
                <p key={i} className="text-sm leading-relaxed text-slate-700">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
