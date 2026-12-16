import fs from "node:fs";
import path from "node:path";
import { ArrowUpRight, Briefcase, Layers, Mail, TrendingUp } from "lucide-react";
import { HERO_HIGHLIGHTS, PROFILE } from "@/data/portfolio";
import { ProfilePhoto } from "./ProfilePhoto";

const HIGHLIGHT_ICONS = [TrendingUp, Briefcase, Layers] as const;

export function HeroSection() {
  const hasPhoto = fs.existsSync(
    path.join(process.cwd(), "public", "images", "bhagwan-singh.jpg")
  );

  return (
    <section
      id="overview"
      className="relative scroll-mt-16 overflow-hidden border-b border-[#1F2937]/80 pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Ambient radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-executive-grid opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#10B981]/14 via-[#3B82F6]/12 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-8">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-1.5 text-xs font-medium text-[#10B981]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              {PROFILE.statusBadge}
            </div>

            {/* Headline & Sub-headline */}
            <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-[#F9FAFB] sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>
            <p className="mt-3 font-heading text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-[#3B82F6] sm:text-2xl">
              {PROFILE.title}
            </p>

            {/* Value Proposition Summary */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              {PROFILE.summary}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 text-sm font-semibold text-[#0B0F19] shadow-lg shadow-[#10B981]/20 transition-all hover:-translate-y-0.5 hover:bg-[#10B981]/90"
              >
                <Mail className="h-4 w-4" />
                Get in Touch
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1F2937] bg-[#111827] px-5 py-3 text-sm font-semibold text-[#F9FAFB] transition-all hover:-translate-y-0.5 hover:border-[#3B82F6]/60 hover:bg-[#111827]/80"
              >
                LinkedIn Profile
                <ArrowUpRight className="h-4 w-4 text-[#3B82F6]" />
              </a>
            </div>
          </div>

          {/* Right Framed Profile Card */}
          <div className="lg:col-span-4">
            <ProfilePhoto hasPhoto={hasPhoto} />
          </div>
        </div>

        {/* Key Highlights Strip (3 Metric Cards — Personal Scale Only) */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {HERO_HIGHLIGHTS.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx];
            const isEmerald = item.accent === "emerald";
            return (
              <div
                key={item.label}
                className="group relative overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111827]/90 p-5 transition-all hover:border-[#3B82F6]/40 sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-heading text-2xl font-bold tracking-tight text-[#F9FAFB] sm:text-3xl">
                      {item.value}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#9CA3AF]">
                      {item.label}
                    </p>
                  </div>
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                      isEmerald
                        ? "border-[#10B981]/25 bg-[#10B981]/10 text-[#10B981]"
                        : "border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#3B82F6]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
