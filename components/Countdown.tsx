"use client";

import { useEffect, useMemo, useState } from "react";

function diffParts(target: Date) {
  const now = new Date();
  const ms = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(ms / 1000);

  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  return { days, hours, mins, secs };
}

export default function Countdown({ targetIso }: { targetIso: string }) {
  const target = useMemo(() => new Date(targetIso), [targetIso]);
  const [parts, setParts] = useState(() => diffParts(target));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = setInterval(() => setParts(diffParts(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <p className="text-center text-xs tracking-[0.25em] text-white/60">
        FESTIVAL STARTS IN
      </p>
      <div className="mt-4 grid grid-cols-4 gap-3 text-center">
        {[
          { v: parts.days, l: "DAYS" },
          { v: parts.hours, l: "HOURS" },
          { v: parts.mins, l: "MINS" },
          { v: parts.secs, l: "SECS" },
        ].map((x) => (
          <div key={x.l}>
            <div className="text-2xl font-semibold text-yellow-300">
              {mounted ? String(x.v).padStart(2, "0") : "--"}
            </div>
            <div className="mt-1 text-[10px] tracking-[0.2em] text-white/50">
              {x.l}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

