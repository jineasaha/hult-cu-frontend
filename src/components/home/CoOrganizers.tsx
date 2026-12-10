import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const coOrganizers = [
  {
    name: "IIC-CU",
    fullName: "Institution’s Innovation Council, University of Calcutta",
    logo: "/images/organizers/iic-logo.png",
  },
  {
    name: "IEEE IMS Society",
    fullName: "IEEE Instrumentation & Measurement Society, SBC CU",
    logo: "/images/organizers/IEEE-IMS.png",
  },
];

export function CoOrganizers() {
  return (
    <Section
      id="co-organizers"
      className="relative isolate scroll-mt-28 overflow-hidden bg-linear-to-br from-blush-pale via-white to-blue-pale py-16 text-navy sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_20%,rgba(214,49,140,0.08),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-64 -z-10 size-[640px] rounded-full border border-maroon/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-80 -right-24 -z-10 size-[640px] rounded-full border-[60px] border-white/70"
      />

      <Container>
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-16">
          <Reveal>
            <div>
              <p className="flex items-center gap-3 font-body text-xs font-bold uppercase tracking-[0.2em] text-maroon">
                <span aria-hidden="true" className="h-px w-8 bg-hult-pink" />
                In collaboration
              </p>
              <h2 className="mt-5 text-balance font-display text-4xl font-bold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[54px]">
                Our
                <br />
                <span className="text-maroon">Co-organizers</span>
              </h2>
              <p className="mt-6 max-w-sm font-body text-base leading-7 text-gray-dark">
                Bringing Hult Prize OnCampus to the University of Calcutta,
                together.
              </p>
              <div className="mt-8 flex items-center gap-3 border-t border-maroon/15 pt-5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-gray">
                Hult Prize OnCampus{" "}
                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-hult-pink"
                />{" "}
                2026–27
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative rounded-[30px] border border-white/80 bg-white/60 p-2 shadow-[0_24px_70px_rgba(122,31,61,0.10)] sm:p-3">
              <div className="relative grid overflow-hidden rounded-[22px] bg-white sm:grid-cols-2">
                {coOrganizers.map((organizer, index) => (
                  <article
                    key={organizer.name}
                    className={`flex min-w-0 flex-col items-center px-6 py-8 text-center sm:px-5 sm:py-10 ${index === 0 ? "border-b border-maroon/10 sm:border-b-0 sm:border-r" : ""}`}
                  >
                    <div className="relative h-36 w-full max-w-64 sm:h-32 lg:h-36">
                      <Image
                        src={organizer.logo}
                        alt={`${organizer.name} logo`}
                        fill
                        sizes="(max-width: 639px) 256px, (max-width: 1023px) 40vw, 260px"
                        className="object-contain"
                      />
                    </div>
                    <div className="mt-6">
                      <h3 className="font-display text-lg font-bold tracking-tight text-navy sm:text-xl">
                        {organizer.name}
                      </h3>
                      <p className="mx-auto mt-2 max-w-56 font-body text-xs leading-5 text-gray-dark">
                        {organizer.fullName}
                      </p>
                    </div>
                  </article>
                ))}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-maroon/15 bg-white text-xl font-light text-maroon shadow-sm"
                >
                  ×
                </span>
              </div>
              <p className="px-3 pb-2 pt-4 text-center font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-gray sm:text-xs">
                University of Calcutta
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
