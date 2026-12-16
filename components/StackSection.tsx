import { Activity, BarChart3, CheckCircle2, Compass, Cpu, Megaphone } from "lucide-react";
import { STACK_CAPABILITIES, type StackCapabilityCard } from "@/data/portfolio";
import { Reveal } from "./Reveal";

const CARD_ICONS: Record<StackCapabilityCard["iconName"], typeof Megaphone> = {
  megaphone: Megaphone,
  activity: Activity,
  barChart: BarChart3,
  compass: Compass,
};

export function StackSection() {
  return (
    <section
      id="stack"
      className="scroll-mt-16 border-b border-[#1F2937]/80 bg-[#0B0F19] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
              <Cpu className="h-3.5 w-3.5" />
              Platforms, Tracking & AI Stack
            </div>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl">
              Technical & Strategic Capabilities
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
              Full-stack paid acquisition infrastructure combining major ad platforms, server-side attribution, automated executive reporting, and AI-accelerated workflows.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {STACK_CAPABILITIES.map((card, idx) => {
            const Icon = CARD_ICONS[card.iconName];
            const isEmerald = card.accent === "emerald";

            return (
              <Reveal key={card.id} delayMs={idx * 70}>
                <div className="h-full rounded-2xl border border-[#1F2937] bg-[#111827] p-6 transition-all hover:border-[#3B82F6]/40 sm:p-7">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isEmerald
                          ? "border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]"
                          : "border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#3B82F6]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#F9FAFB] sm:text-xl">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#9CA3AF] sm:text-sm">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-[#1F2937]/80 pt-5">
                    {card.items.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isEmerald ? "text-[#10B981]" : "text-[#3B82F6]"
                          }`}
                        />
                        <div className="text-[#F9FAFB]">
                          <span className="font-medium">{item.label}</span>
                          {item.detail && (
                            <span className="text-[#9CA3AF]">
                              {" "}
                              — {item.detail}
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
