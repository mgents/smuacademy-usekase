import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CourseCard } from "./CourseCard";
import type { Course } from "@/data/courses";

interface RelatedCoursesProps {
  courses: Course[];
}

export function RelatedCourses({ courses }: RelatedCoursesProps) {
  if (courses.length === 0) return null;

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            title="Related Courses"
            subtitle="Continue your AI venture creation journey"
            align="center"
          />
        </ScrollReveal>
        <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-2">
          {courses.map((course, i) => (
            <ScrollReveal key={course.slug} delay={100 * i}>
              <CourseCard course={course} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
