"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1F2937]/80 bg-[#0B0F19]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#overview"
          className="group flex items-center gap-2.5 text-[#F9FAFB] focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#10B981]/30 bg-gradient-to-br from-[#111827] to-[#0B0F19] font-heading text-sm font-bold tracking-tight text-[#10B981] shadow-sm transition-colors group-hover:border-[#10B981]/60">
            {PROFILE.initials}
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-heading text-sm font-semibold tracking-tight text-[#F9FAFB]">
              {PROFILE.name}
            </span>
            <span className="hidden text-[11px] font-medium text-[#9CA3AF] sm:block">
              Performance Marketing
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-[#9CA3AF] transition-colors hover:bg-[#111827] hover:text-[#F9FAFB]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3.5 py-2 text-xs font-semibold text-[#F9FAFB] transition-all hover:border-[#3B82F6]/60 hover:bg-[#111827]/80"
          >
            <Mail className="h-3.5 w-3.5 text-[#3B82F6]" />
            Email Me
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-3.5 py-2 text-xs font-semibold text-[#0B0F19] shadow-sm shadow-[#10B981]/20 transition-all hover:bg-[#10B981]/90"
          >
            Connect on LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] p-2 text-[#9CA3AF] transition-colors hover:text-[#F9FAFB] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1F2937] bg-[#0B0F19]/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#9CA3AF] transition-colors hover:bg-[#111827] hover:text-[#F9FAFB]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2.5 text-xs font-semibold text-[#F9FAFB]"
            >
              <Mail className="h-3.5 w-3.5 text-[#3B82F6]" />
              Email Me
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#10B981] px-3 py-2.5 text-xs font-semibold text-[#0B0F19]"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
