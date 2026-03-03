import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Course } from "@/data/courses";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:border-gold-300 hover:shadow-lg hover:shadow-gold-400/10"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-navy-500">
        <Image
          src={course.cardImage}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-500/60 to-transparent" />
        <div className="absolute bottom-3 left-3 flex gap-2">
          <Badge variant="gold">
            <Clock className="mr-1 h-3 w-3" />
            {course.duration}
          </Badge>
          <Badge variant="navy" className="border border-white/20 bg-white/10">
            <MapPin className="mr-1 h-3 w-3" />
            {course.format}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-navy-500">
          {course.shortTitle}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-500">
          {course.tagline}
        </p>
        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-gold-500 transition-colors group-hover:text-gold-600">
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
