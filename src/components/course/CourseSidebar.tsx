"use client";

import { Clock, MapPin, BarChart3, Calendar, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface CourseSidebarProps {
  duration: string;
  format: string;
  level: string;
  fee: string;
  nextDate: string;
}

export function CourseSidebar({
  duration,
  format,
  level,
  fee,
  nextDate,
}: CourseSidebarProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50">
      <h3 className="text-lg font-semibold text-slate-900">Key Information</h3>
      <div className="section-divider mt-3" />

      <ul className="mt-6 space-y-5">
        <li className="flex items-start gap-3">
          <DollarSign className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Course Fee
            </p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900">
              {fee}
            </p>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Duration
            </p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900">
              {duration}
            </p>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Format
            </p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900">
              {format}
            </p>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <BarChart3 className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Level
            </p>
            <Badge variant="success" className="mt-1">
              {level}
            </Badge>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Next Available Date
            </p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900">
              {nextDate}
            </p>
          </div>
        </li>
      </ul>

      <div className="mt-8 space-y-3">
        <Button className="w-full" size="lg">
          Register Now
        </Button>
        <Button variant="secondary" className="w-full" size="md">
          Download Brochure
        </Button>
      </div>
    </div>
  );
}
