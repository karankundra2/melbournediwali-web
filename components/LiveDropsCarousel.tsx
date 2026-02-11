"use client";

import { useCallback, useMemo, useRef } from "react";

export default function LiveDropsCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const gap = 16;

  const scrollByCard = useCallback((direction: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const cardWidth = card?.getBoundingClientRect().width ?? 0;
    const delta = (cardWidth + gap) * (direction === "left" ? -1 : 1);
    track.scrollBy({ left: delta, behavior: "smooth" });
  }, []);

  const trackClassName = useMemo(
    () =>
      [
        "flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar",
        "pb-2 pr-10",
      ].join(" "),
    [],
  );

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Scroll left"
        onClick={() => scrollByCard("left")}
        className="absolute -left-2 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/10 bg-black/60 p-2 text-white/80 shadow-lg backdrop-blur sm:inline-flex"
      >
        <span className="text-lg leading-none">&lt;</span>
      </button>
      <button
        type="button"
        aria-label="Scroll right"
        onClick={() => scrollByCard("right")}
        className="absolute -right-2 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/10 bg-black/60 p-2 text-white/80 shadow-lg backdrop-blur sm:inline-flex"
      >
        <span className="text-lg leading-none">&gt;</span>
      </button>

      <div
        ref={trackRef}
        className={trackClassName}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <div
          className="snap-start shrink-0 h-[340px] w-[260px] overflow-hidden rounded-[24px] border border-white/10 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.4)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(26, 10, 62, 0) 0%, rgba(26, 10, 62, 0.85) 70%), url(/rangoli.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center center",
          }}
        >
          <div className="h-full w-full bg-black/10">
            <div className="flex h-full flex-col justify-between p-5">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#FFD700] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1A0A3E]">
                  SPONSOR DROP
                </span>
              </div>
              <div className="mt-20">
                <h3 className="font-serif text-lg leading-snug text-white">
                  Sponsor Drop: Rangoli Competition
                </h3>
                <p className="mt-2 text-xs text-white/70">
                  Enter & share your design to unlock a festival stamp.
                </p>
                <button className="mt-4 inline-flex items-center justify-center rounded-full bg-yellow-300 px-4 py-2 text-xs font-semibold text-black">
                  Enter now
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          className="snap-start shrink-0 h-[340px] w-[260px] overflow-hidden rounded-[24px] border border-white/10 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.4)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(26, 10, 62, 0) 0%, rgba(26, 10, 62, 0.85) 70%), url(/a-dietitians-guide-to-a-balanced-plate-teaser.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center center",
          }}
        >
          <div className="h-full w-full bg-black/10">
            <div className="flex h-full flex-col justify-between p-5">
              <div>
                <span className="inline-flex items-center rounded-full bg-orange-300 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1A0A3E]">
                  VENDOR
                </span>
              </div>
              <div className="mt-20">
                <h3 className="font-serif text-lg leading-snug text-white">
                  Vendor Spotlight
                </h3>
                <p className="mt-2 text-xs text-white/70">
                  Exclusive tasting menu drop this week.
                </p>
                <button className="mt-4 inline-flex items-center justify-center rounded-full bg-yellow-300 px-4 py-2 text-xs font-semibold text-black">
                  View menu
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          className="snap-start shrink-0 h-[340px] w-[260px] overflow-hidden rounded-[24px] border border-white/10 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.4)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(26, 10, 62, 0) 0%, rgba(26, 10, 62, 0.85) 70%), url(/3483b44b640b230e16ce039bf2ec8cc9.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center center",
          }}
        >
          <div className="h-full w-full bg-black/10">
            <div className="flex h-full flex-col justify-between p-5">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#FFD700] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1A0A3E]">
                  PERFORMANCE
                </span>
              </div>
              <div className="mt-20">
                <h3 className="font-serif text-lg leading-snug text-white">
                  Performer Reveal: Classical Dance
                </h3>
                <p className="mt-2 text-xs text-white/70">
                  Classical dance troupe confirmed for the main stage.
                </p>
                <button className="mt-4 inline-flex items-center justify-center rounded-full bg-yellow-300 px-4 py-2 text-xs font-semibold text-black">
                  Learn more
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
