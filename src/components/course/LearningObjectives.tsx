import { CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface LearningObjectivesProps {
  objectives: string[];
  label?: string;
}

export function LearningObjectives({
  objectives,
  label = "Key Learning Objectives",
}: LearningObjectivesProps) {
  return (
    <section className="py-12">
      <ScrollReveal>
        <SectionHeading title={label} />
      </ScrollReveal>
      <div className="grid gap-4 sm:grid-cols-2">
        {objectives.map((obj, i) => (
          <ScrollReveal key={i} delay={50 * i}>
            <div className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <span className="text-sm leading-relaxed text-slate-700">
                {obj}
              </span>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
