"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ProfilePhotoProps {
  hasPhoto: boolean;
}

export function ProfilePhoto({ hasPhoto }: ProfilePhotoProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "fallback">(
    hasPhoto ? "loading" : "fallback"
  );

  useEffect(() => {
    if (!hasPhoto) return;
    const img = imgRef.current;
    if (!img || !img.complete) return;
    const raf = requestAnimationFrame(() => {
      setStatus(img.naturalWidth > 0 ? "loaded" : "fallback");
    });
    return () => cancelAnimationFrame(raf);
  }, [hasPhoto]);

  return (
    <div className="relative mx-auto w-full max-w-[300px] lg:mx-0">
      {/* Subtle ambient accent border glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-[#10B981]/50 via-[#1F2937] to-[#3B82F6]/50 opacity-80 blur-[1px]"
      />

      <div className="relative overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111827] p-2.5 shadow-2xl">
        <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-[#1F2937]/80 bg-[#0B0F19]">
          {/* Render profile photo only when present on disk, with client error fallback */}
          {hasPhoto && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              ref={imgRef}
              src={PROFILE.photoPath}
              alt={`${PROFILE.name} — ${PROFILE.shortTitle}`}
              onLoad={() => setStatus("loaded")}
              onError={() => setStatus("fallback")}
              className={`h-full w-full object-cover object-top transition-opacity duration-300 ${
                status === "loaded" ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Clean BS Monogram Fallback */}
          {status !== "loaded" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.16),_transparent_58%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.14),_transparent_55%),#0B0F19] p-6 text-center">
              <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-2xl border border-[#10B981]/35 bg-gradient-to-br from-[#111827] to-[#0B0F19] shadow-inner shadow-[#10B981]/10">
                <span className="font-heading text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-[#F9FAFB] via-[#10B981] to-[#3B82F6]">
                  {PROFILE.initials}
                </span>
              </div>
              <p className="font-heading text-sm font-semibold tracking-wide text-[#F9FAFB]">
                {PROFILE.name}
              </p>
              <p className="mt-1 text-xs text-[#9CA3AF]">
                Digital & Performance Marketing
              </p>
            </div>
          )}

          {/* Subtle bottom executive strip */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#1F2937]/80 bg-[#0B0F19]/95 px-3.5 py-2.5 backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#9CA3AF]">
              <MapPin className="h-3.5 w-3.5 text-[#10B981]" />
              {PROFILE.locationShort}
            </span>
            <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2 py-0.5 text-[10px] font-semibold text-[#10B981]">
              M.Com &apos;23
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
