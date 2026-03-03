"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Clock, MapPin } from "lucide-react";

interface CourseHeroProps {
  title: string;
  tagline: string;
  duration: string;
  format: string;
  heroImage: string;
}

export function CourseHero({
  title,
  tagline,
  duration,
  format,
  heroImage,
}: CourseHeroProps) {
  return (
    <section className="relative min-h-[50vh] overflow-hidden bg-navy-500 pt-16 sm:min-h-[60vh]">
      {/* Background image */}
      <Image
        src={heroImage}
        alt={title}
        fill
        priority
        className="object-cover opacity-30"
        sizes="100vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-500 via-navy-500/80 to-navy-500/40" />

      {/* Content */}
      <div className="relative mx-auto flex min-h-[50vh] max-w-7xl items-end px-4 pb-12 sm:min-h-[60vh] sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Badge variant="gold">
              <Clock className="mr-1 h-3 w-3" />
              {duration}
            </Badge>
            <Badge variant="navy" className="border border-white/20 bg-white/10">
              <MapPin className="mr-1 h-3 w-3" />
              {format}
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 max-w-2xl text-lg text-slate-200 sm:text-xl"
          >
            {tagline}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
