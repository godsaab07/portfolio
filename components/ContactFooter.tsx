"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: ignore if clipboard API is unavailable
    }
  };

  return (
    <footer id="contact" className="scroll-mt-16 bg-[#0B0F19] pt-16 pb-10 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-[#1F2937] bg-gradient-to-br from-[#111827] via-[#111827] to-[#0B0F19] p-6 sm:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981]">
                Direct Contact
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl">
                Let&apos;s Connect
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                Reach out directly via email, phone/WhatsApp, or LinkedIn for performance marketing roles and strategic discussions.
              </p>
            </div>

            {/* Direct Action Cards */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Email Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#0B0F19]/80 p-5 transition-colors hover:border-[#10B981]/45">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 block break-all text-sm font-semibold text-[#F9FAFB] transition-colors hover:text-[#10B981]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-1.5 text-xs font-semibold text-[#F9FAFB] transition-colors hover:border-[#10B981]/50 hover:text-[#10B981]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#10B981]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Email
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-[#9CA3AF] transition-colors hover:text-[#F9FAFB]"
                  >
                    Send
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Phone / WhatsApp Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#0B0F19]/80 p-5 transition-colors hover:border-[#3B82F6]/45">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#3B82F6]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={PROFILE.phoneHref}
                    className="mt-1 block text-sm font-semibold text-[#F9FAFB] transition-colors hover:text-[#3B82F6]"
                  >
                    {PROFILE.phoneDisplay}
                  </a>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-1.5 text-xs font-semibold text-[#F9FAFB] transition-colors hover:border-[#3B82F6]/50"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#3B82F6]" />
                    Call
                  </a>
                  <a
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1.5 text-xs font-semibold text-[#10B981] transition-colors hover:bg-[#10B981]/20"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* LinkedIn Card */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#0B0F19]/80 p-5 transition-colors hover:border-[#3B82F6]/50"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#3B82F6]">
                    <LinkedInIcon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                    LinkedIn
                  </p>
                  <p className="mt-1 break-all text-sm font-semibold text-[#F9FAFB] transition-colors group-hover:text-[#3B82F6]">
                    {PROFILE.linkedinDisplay}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#3B82F6]">
                  View Profile
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>

              {/* Location & Languages Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#0B0F19]/80 p-5">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
                    <Globe className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                    Location & Languages
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#F9FAFB]">
                    {PROFILE.locationShort}
                  </p>
                </div>
                <p className="mt-4 text-xs font-medium text-[#9CA3AF]">
                  {PROFILE.languages.join(", ")}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom Copyright Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#1F2937]/80 pt-6 text-xs text-[#9CA3AF] sm:flex-row">
          <p>© 2026 Bhagwan Singh. All rights reserved.</p>
          <p>
            {PROFILE.locationShort} • {PROFILE.languages.join(" • ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
