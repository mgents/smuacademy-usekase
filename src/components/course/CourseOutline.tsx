import { Accordion } from "@/components/ui/Accordion";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { CourseModule } from "@/data/courses";

interface CourseOutlineProps {
  label: string;
  modules: CourseModule[];
}

export function CourseOutline({ label, modules }: CourseOutlineProps) {
  const accordionItems = modules.map((mod) => ({
    title: mod.title,
    content: (
      <ul className="space-y-2 pl-1">
        {mod.items.map((item, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
            {item}
          </li>
        ))}
      </ul>
    ),
  }));

  return (
    <section className="py-12">
      <ScrollReveal>
        <SectionHeading title={label} subtitle={`${modules.length} modules covering the full journey from concept to launch`} />
      </ScrollReveal>
      <ScrollReveal delay={100}>
        <Accordion items={accordionItems} allowMultiple />
      </ScrollReveal>
    </section>
  );
}
