"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Home" },
  { href: "/community", label: "Community" },
  { href: "/events", label: "Events" },
  { href: "/rewards", label: "Rewards" },
  { href: "/more", label: "More" },
];

export default function BottomTabs() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 mx-auto w-full max-w-md border-t border-white/10 bg-black/40 backdrop-blur">
      <div className="flex items-center justify-between px-3 py-3">
        {tabs.map((t) => {
          const active =
            t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);

          return (
            <Link
              key={t.href}
              href={t.href}
              className={`flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-xs ${
                active ? "text-yellow-300" : "text-white/60"
              }`}
            >
              <span className="text-[11px]">{t.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}