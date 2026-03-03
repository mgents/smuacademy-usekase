import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface CourseOverviewProps {
  paragraphs: string[];
}

export function CourseOverview({ paragraphs }: CourseOverviewProps) {
  return (
    <section className="py-12">
      <ScrollReveal>
        <SectionHeading title="Course Overview" />
      </ScrollReveal>
      <ScrollReveal delay={100}>
        <div className="space-y-4">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-slate-600">
              {p}
            </p>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
