"use client";

import { useState } from "react";
import { Building2, FlaskConical, Globe2, Megaphone, Smartphone, Sparkles } from "lucide-react";
import {
  BRAND_PORTFOLIO,
  PORTFOLIO_CATEGORIES,
  type BrandPortfolioItem,
  type PortfolioCategory,
} from "@/data/portfolio";
import { Reveal } from "./Reveal";

function getCategoryIcon(category: BrandPortfolioItem["category"]) {
  switch (category) {
    case "Hospitality":
      return Globe2;
    case "D2C & Retail":
      return Building2;
    case "Apps & Lead Gen":
      return Smartphone;
    case "Brand Awareness":
      return Megaphone;
    case "Agency Pilots":
      return FlaskConical;
  }
}

export function BrandPortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All Brands");

  const filteredBrands =
    activeCategory === "All Brands"
      ? BRAND_PORTFOLIO
      : BRAND_PORTFOLIO.filter((brand) => brand.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="scroll-mt-16 border-b border-[#1F2937]/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#10B981]">
                <Sparkles className="h-3.5 w-3.5" />
                Brand & Campaign Portfolio
              </div>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl">
                Multi-Market Brand Execution
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                Selected client engagements highlighting advertising platforms, funnel objectives, and strategic execution across international hospitality, D2C, and high-intent acquisition.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter brands by category"
              className="flex flex-wrap gap-2"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                const count =
                  category === "All Brands"
                    ? BRAND_PORTFOLIO.length
                    : BRAND_PORTFOLIO.filter((b) => b.category === category).length;

                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      isActive
                        ? "border-[#10B981]/60 bg-[#10B981]/15 text-[#10B981] shadow-sm shadow-[#10B981]/10"
                        : "border-[#1F2937] bg-[#111827] text-[#9CA3AF] hover:border-[#3B82F6]/40 hover:text-[#F9FAFB]"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[11px] font-medium ${
                        isActive
                          ? "bg-[#10B981]/20 text-[#10B981]"
                          : "bg-[#0B0F19] text-[#9CA3AF]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Brand Cards Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredBrands.map((brand) => {
            const CategoryIcon = getCategoryIcon(brand.category);
            const isAzumi = brand.id === "azumi-group";
            const isEmerald = brand.accent === "emerald";
            const shouldSpanTwo =
              (isAzumi && activeCategory === "All Brands") ||
              filteredBrands.length === 1;

            return (
              <article
                key={brand.id}
                className={`group flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#111827] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B82F6]/45 ${
                  shouldSpanTwo ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div>
                  {/* Card Top Row */}
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                        isEmerald
                          ? "border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]"
                          : "border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#3B82F6]"
                      }`}
                    >
                      <CategoryIcon className="h-3 w-3" />
                      {brand.category}
                    </span>
                  </div>

                  {/* Brand Name & Subtitle */}
                  <div className="mt-4">
                    <h3 className="font-heading text-xl font-bold tracking-tight text-[#F9FAFB]">
                      {brand.name}
                      {brand.subtitle && (
                        <span className="ml-2 text-sm font-medium text-[#9CA3AF]">
                          ({brand.subtitle})
                        </span>
                      )}
                    </h3>

                    {/* Sub-brands (Azumi Group portfolio) */}
                    {brand.subBrands && brand.subBrands.length > 0 && (
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                          Brands:
                        </span>
                        {brand.subBrands.map((sub) => (
                          <span
                            key={sub}
                            className="rounded-md border border-[#1F2937] bg-[#0B0F19] px-2.5 py-0.5 text-xs font-medium text-[#F9FAFB]"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Strategic Scope */}
                  <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF]">
                    {brand.scope}
                  </p>
                </div>

                {/* Platforms Used */}
                <div className="mt-6 border-t border-[#1F2937]/80 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                    Platforms & Tools
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {brand.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-lg border border-[#1F2937] bg-[#0B0F19]/90 px-2.5 py-1 text-xs font-medium text-[#F9FAFB] transition-colors group-hover:border-[#3B82F6]/30"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
