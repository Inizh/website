import { home } from "@/lib/data";

export function StatsBar() {
  return (
    <section className="border-y border-hairline" aria-label="Company figures">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-px bg-hairline md:grid-cols-4">
        {home.stats.map((stat) => (
          <div key={stat.label} className="bg-canvas px-6 py-10 text-center">
            <div className="type-display-md text-ink">{stat.value}</div>
            <div className="type-caption mt-1 text-body">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
