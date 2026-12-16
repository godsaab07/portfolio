import { Award, BriefcaseBusiness, GraduationCap, MapPin } from "lucide-react";
import { EXPERIENCE_TIMELINE, PROFILE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-b border-[#1F2937]/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#10B981]">
              <BriefcaseBusiness className="h-3.5 w-3.5" />
              Career Timeline & Education
            </div>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl">
              Agency Progression & Credentials
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
              2.5+ years of progressive agency ownership managing multi-market accounts, pacing high-scale monthly budgets, and collaborating across creative and strategy teams.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Experience Timeline */}
          <div className="relative space-y-6 lg:col-span-8">
            {/* Vertical Timeline Rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-5 top-6 hidden w-px bg-gradient-to-b from-[#10B981]/60 via-[#3B82F6]/40 to-[#1F2937] sm:block"
            />

            {EXPERIENCE_TIMELINE.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 80}>
                <div className="relative sm:pl-14">
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-2.5 top-6 hidden h-5 w-5 items-center justify-center rounded-full border-2 bg-[#0B0F19] sm:flex ${
                      idx === 0 ? "border-[#10B981]" : "border-[#3B82F6]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        idx === 0 ? "bg-[#10B981]" : "bg-[#3B82F6]"
                      }`}
                    />
                  </div>

                  <div className="rounded-2xl border border-[#1F2937] bg-[#111827] p-6 transition-colors hover:border-[#3B82F6]/40 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                          idx === 0
                            ? "border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]"
                            : "border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#3B82F6]"
                        }`}
                      >
                        <Award className="h-3 w-3" />
                        {item.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9CA3AF]">
                        <MapPin className="h-3.5 w-3.5 text-[#9CA3AF]" />
                        {item.company}, {item.location}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-xl font-bold text-[#F9FAFB]">
                      {item.role}
                    </h3>

                    <ul className="mt-4 space-y-2.5">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9CA3AF]"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              idx === 0 ? "bg-[#10B981]" : "bg-[#3B82F6]"
                            }`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Education & Credentials Sidebar */}
          <div className="lg:col-span-4">
            <Reveal delayMs={140}>
              <div className="rounded-2xl border border-[#1F2937] bg-[#111827] p-6 sm:p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#3B82F6]">
                  <GraduationCap className="h-5 w-5" />
                </div>

                <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
                  Education
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#F9FAFB]">
                  {PROFILE.education.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#10B981]">
                  {PROFILE.education.year}
                </p>

                <div className="mt-6 space-y-3 border-t border-[#1F2937]/80 pt-5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#9CA3AF]">Location</span>
                    <span className="font-medium text-[#F9FAFB]">
                      {PROFILE.locationShort}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#9CA3AF]">Languages</span>
                    <span className="font-medium text-[#F9FAFB]">
                      {PROFILE.languages.join(", ")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#9CA3AF]">Managed Scale</span>
                    <span className="font-medium text-[#10B981]">
                      ₹80L – ₹1.3Cr / mo
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
