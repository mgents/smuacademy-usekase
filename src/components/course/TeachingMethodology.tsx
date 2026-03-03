import { Beaker, HandHelping, Users2, Presentation } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const methodologyIcons = [Beaker, HandHelping, Users2, Presentation];

interface TeachingMethodologyProps {
  methods: string[];
}

export function TeachingMethodology({ methods }: TeachingMethodologyProps) {
  return (
    <section className="py-12">
      <ScrollReveal>
        <SectionHeading title="Teaching Methodology" />
      </ScrollReveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {methods.map((method, i) => {
          const Icon = methodologyIcons[i % methodologyIcons.length];
          return (
            <ScrollReveal key={i} delay={100 * i}>
              <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-6 text-center transition-all hover:border-gold-300 hover:shadow-md">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gold-50 text-gold-500">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="text-sm font-medium text-slate-800">{method}</p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
