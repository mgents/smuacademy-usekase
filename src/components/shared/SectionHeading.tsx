import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "text-center", "mb-10", className)}>
      <h2 className="font-display text-3xl font-bold text-navy-500 sm:text-4xl">
        {title}
      </h2>
      <div
        className={cn(
          "section-divider mt-4",
          align === "center" && "mx-auto"
        )}
      />
      {subtitle && (
        <p className="mt-4 max-w-2xl text-lg text-slate-500">
          {subtitle}
        </p>
      )}
    </div>
  );
}
