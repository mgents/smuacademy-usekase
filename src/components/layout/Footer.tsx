import Link from "next/link";
import { Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-500">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Top: Logo + columns */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white">
                <span className="text-sm font-bold text-navy-500">S</span>
              </div>
              <span className="text-lg font-bold text-white">
                SMU Academy
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">
              Singapore Management University Academy. Professional and
              continuing education for lifelong learners.
            </p>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-sm font-semibold text-white">Courses</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/courses/zero-to-one-ai-powered-domain-builder-sprint"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  Domain Builder Sprint
                </Link>
              </li>
              <li>
                <Link
                  href="/courses/master-your-domain-with-ai"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  Expertise to Enterprise
                </Link>
              </li>
              <li>
                <Link
                  href="/courses/build-launch-scale-ai-venture-lab"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  AI Venture Lab
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  All Courses
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  About SMU Academy
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span className="text-sm text-slate-300">
                  81 Victoria Street, Singapore 188065
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <span className="text-sm text-slate-300">+65 6828 0100</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <span className="text-sm text-slate-300">
                  academy@smu.edu.sg
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-400">
            &copy; {year} Singapore Management University. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/school/singapore-management-university/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 transition-colors hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Large brand text watermark */}
      <div className="relative -mb-4 overflow-hidden px-4 pb-8 pt-4">
        <p
          className="text-center font-extrabold leading-none tracking-tighter text-white/[0.03]"
          style={{ fontSize: "clamp(4rem, 12vw, 12rem)" }}
        >
          SMU Academy
        </p>
      </div>
    </footer>
  );
}
