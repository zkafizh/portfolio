import { SectionHeading } from "@/components/section-heading";
import { StatusBadge } from "@/components/status-badge";
import { currentlyBuilding } from "@/content/currently";

export function Currently() {
  return (
    <section
      id="currently"
      aria-labelledby="currently-title"
      className="border-t border-line"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 lg:py-28">
        <SectionHeading
          index="03"
          label="Currently"
          title={<span id="currently-title">What is moving now.</span>}
          lede="Active work and open gates. Nothing here is presented as finished if it is not."
        />

        <div className="mt-14 border-b border-line lg:mt-20">
          {currentlyBuilding.map((entry, index) => (
            <article
              key={entry.project}
              className="grid gap-5 border-t border-line py-8 lg:grid-cols-12 lg:gap-8 lg:py-10"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent lg:col-span-1">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div className="lg:col-span-4">
                <h3 className="font-serif text-[clamp(1.8rem,2.7vw,2.6rem)] leading-[1.02] tracking-[-0.02em]">
                  {entry.project}
                </h3>
                <div className="mt-3">
                  <StatusBadge label={entry.status} tone={entry.tone} />
                </div>
              </div>
              <div className="lg:col-span-7">
                <p className="max-w-[58ch] text-[16px] leading-[1.6] text-muted">
                  {entry.detail}
                </p>
                <p className="mt-4 max-w-[58ch] text-sm leading-[1.55] text-paper">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    Next /{" "}
                  </span>
                  {entry.next}
                </p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  Last touched · {entry.lastTouched}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
