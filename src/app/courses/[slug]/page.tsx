import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CourseHero } from "@/components/course/CourseHero";
import { CourseSidebar } from "@/components/course/CourseSidebar";
import { CourseOverview } from "@/components/course/CourseOverview";
import { LearningObjectives } from "@/components/course/LearningObjectives";
import { CourseOutline } from "@/components/course/CourseOutline";
import { TargetAudience } from "@/components/course/TargetAudience";
import { Prerequisites } from "@/components/course/Prerequisites";
import { TeachingMethodology } from "@/components/course/TeachingMethodology";
import { StrategicValue } from "@/components/course/StrategicValue";
import { RelatedCourses } from "@/components/course/RelatedCourses";
import { courses, getCourseBySlug, getRelatedCourses } from "@/data/courses";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "Course Not Found" };

  return {
    title: course.title,
    description: course.tagline,
  };
}

export default async function CoursePage({ params }: PageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const relatedCourses = getRelatedCourses(course.slug);

  return (
    <>
      <Header />

      <CourseHero
        title={course.title}
        tagline={course.tagline}
        duration={course.duration}
        format={course.format}
        heroImage={course.heroImage}
      />

      {/* Main content with sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Sidebar - mobile: top, desktop: right sticky */}
          <aside className="mb-8 lg:order-2 lg:col-span-4 lg:mb-0">
            <div className="lg:sticky lg:top-24">
              <CourseSidebar
                duration={course.duration}
                format={course.format}
                level={course.level}
                fee={course.fee}
                nextDate={course.nextDate}
              />
            </div>
          </aside>

          {/* Main content */}
          <main className="lg:col-span-8">
            <CourseOverview paragraphs={course.overview} />

            <LearningObjectives
              objectives={course.learningObjectives}
              label={
                course.slug === "build-launch-scale-ai-venture-lab"
                  ? "What Participants Will Gain"
                  : "Key Learning Objectives"
              }
            />

            <CourseOutline
              label={course.outlineLabel}
              modules={course.modules}
            />

            <TargetAudience
              label={course.audienceLabel}
              audience={course.audience}
            />

            <Prerequisites items={course.prerequisites} />

            {course.teachingMethodology && (
              <TeachingMethodology methods={course.teachingMethodology} />
            )}

            {course.strategicValue && (
              <StrategicValue items={course.strategicValue} />
            )}
          </main>
        </div>
      </div>

      <RelatedCourses courses={relatedCourses} />

      <Footer />
    </>
  );
}
