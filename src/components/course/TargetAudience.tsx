import {
  GraduationCap,
  BookOpen,
  Lightbulb,
  Briefcase,
  Users,
  Rocket,
  Target,
  TrendingUp,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { AudienceItem } from "@/data/courses";

const iconMap = {
  GraduationCap,
  BookOpen,
  Lightbulb,
  Briefcase,
  Users,
  Rocket,
  Target,
  TrendingUp,
};

interface TargetAudienceProps {
  label: string;
  audience: AudienceItem[];
}

export function TargetAudience({ label, audience }: TargetAudienceProps) {
  return (
    <section className="py-12">
      <ScrollReveal>
        <SectionHeading title={label} />
      </ScrollReveal>
      <div className="grid gap-6 sm:grid-cols-2">
        {audience.map((item, i) => {
          const Icon = iconMap[item.icon];
          return (
            <ScrollReveal key={i} delay={100 * i}>
              <div className="group rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-gold-300 hover:shadow-md">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-navy-500/5 text-navy-500 transition-colors group-hover:bg-gold-50 group-hover:text-gold-500">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
