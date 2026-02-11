import Countdown from "../components/Countdown";
import LiveDropsCarousel from "../components/LiveDropsCarousel";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="space-y-6">
      <header>
        <h1 className="font-serif text-4xl text-yellow-300">Namaste, Karan</h1>
      </header>

      <Countdown targetIso="2026-10-11T10:00:00+11:00" />

      <section className="flex items-center justify-between">
        <h2 className="font-serif text-2xl text-yellow-300">Live Drops</h2>
        <Link href="/events" className="text-sm text-yellow-300/90">
          View all
        </Link>
      </section>

      <LiveDropsCarousel />

      <section className="grid grid-cols-2 gap-4">
        <Link
          href="/events"
          className="rounded-3xl border border-white/10 bg-white/5 p-4"
        >
          <div className="text-sm font-semibold">Schedule</div>
          <div className="mt-1 text-xs text-white/60">What’s on now?</div>
        </Link>

        <Link
          href="/rewards"
          className="rounded-3xl border border-white/10 bg-white/5 p-4"
        >
          <div className="text-sm font-semibold">My Passport</div>
          <div className="mt-1 text-xs text-white/60">View your stamps</div>
        </Link>
      </section>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <div className="text-sm font-semibold">Scan & Collect</div>
        <div className="mt-1 text-xs text-white/60">
          Visit stalls to earn stamps
        </div>
      </div>
    </main>
  );
}
