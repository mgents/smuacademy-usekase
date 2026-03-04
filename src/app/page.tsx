"use client";

import { motion } from "framer-motion";
import { Brain, Wrench, Rocket, Code2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CourseCard } from "@/components/course/CourseCard";
import { courses } from "@/data/courses";

const valuePillars = [
  {
    icon: Code2,
    title: "No Coding Required",
    description:
      "Build powerful AI solutions using no-code and low-code tools. Your domain expertise is the only prerequisite.",
  },
  {
    icon: Brain,
    title: "Domain-First Approach",
    description:
      "Start with what you know best. Our methodology leverages your existing expertise to create AI-enabled ventures.",
  },
  {
    icon: Wrench,
    title: "Build Real Prototypes",
    description:
      "Leave with a working, demonstrable AI-powered prototype — not just theoretical knowledge.",
  },
  {
    icon: Rocket,
    title: "Flexible Programme Formats",
    description:
      "From single-day workshops to 13-week structured programmes — choose the depth and pace that fits your goals.",
  },
];

export default function HomePage() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-500 pt-16">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 50%, rgba(212, 168, 67, 0.3) 0%, transparent 50%), radial-gradient(circle at 75% 50%, rgba(0, 59, 92, 0.5) 0%, transparent 50%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-2 text-sm font-medium text-gold-300"
            >
              <Brain className="h-4 w-4" />
              From Zero to One: AI-Powered Venture Creation
            </motion.div>

            <h1 className="font-display text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Transform Your Expertise into{" "}
              <span className="text-gold-400">AI-Powered Ventures</span>
            </h1>

            <p className="mt-6 text-lg text-slate-300 sm:text-xl">
              Hands-on programmes that empower domain experts to build, launch,
              and scale AI-enabled solutions — no coding experience required.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                className="min-w-[200px]"
                onClick={() => {
                  document
                    .getElementById("courses")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Explore Courses
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="min-w-[200px] border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                Download Brochure
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 60V30C240 10 480 0 720 10C960 20 1200 40 1440 30V60H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Courses Grid */}
      <section id="courses" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              title="Our Programmes"
              subtitle="Choose the programme that best fits your journey — from a one-day sprint to a 13-week venture lab"
              align="center"
            />
          </ScrollReveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course, i) => (
              <ScrollReveal key={course.slug} delay={100 * i}>
                <CourseCard course={course} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              title="Why These Workshops?"
              subtitle="Designed for professionals who want to create real AI-powered impact in their domain"
              align="center"
            />
          </ScrollReveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {valuePillars.map((pillar, i) => (
              <ScrollReveal key={i} delay={100 * i}>
                <div className="rounded-xl border border-slate-200 bg-white p-6 text-center transition-all hover:border-gold-300 hover:shadow-md">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-navy-500/5 text-navy-500">
                    <pillar.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {pillar.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-navy-500 py-16 sm:py-20">
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 50%, rgba(212, 168, 67, 0.4) 0%, transparent 60%)",
            }}
          />
        </div>
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to Transform Your Expertise?
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Join SMU Academy&apos;s AI workshop series and move from concept to a
              live, demonstrable AI-enabled solution.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                className="min-w-[200px]"
                onClick={() => {
                  document
                    .getElementById("courses")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                View Courses
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="min-w-[200px] border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                Contact Us
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
