import { Star } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface StrategicValueProps {
  items: string[];
}

export function StrategicValue({ items }: StrategicValueProps) {
  return (
    <section className="py-12">
      <ScrollReveal>
        <SectionHeading
          title="Strategic Value for SMU Academy"
          subtitle="How this workshop advances SMU Academy's mission"
        />
      </ScrollReveal>
      <ScrollReveal delay={100}>
        <div className="rounded-xl border border-gold-200 bg-gradient-to-br from-gold-50 to-white p-8">
          <ul className="space-y-4">
            {items.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <Star className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                <span className="text-sm leading-relaxed text-slate-700">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </section>
  );
}
