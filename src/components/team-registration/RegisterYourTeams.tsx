"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Award, Download, ShieldCheck, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { competitionSchedule } from "@/data/competition-schedule";

// Table II, point 6 of the organiser-supplied MAR requirement table.
const marPoints = [
  { level: "District", award: 7, cap: 14 },
  { level: "State level", award: 10, cap: 20 },
  { level: "National level", award: 15, cap: 30 },
  { level: "International level", award: 20, cap: 40 },
];

export function RegisterYourTeams() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousOverflowRef = useRef<string | null>(null);

  const restoreScroll = () => {
    if (previousOverflowRef.current !== null) {
      document.body.style.overflow = previousOverflowRef.current;
      previousOverflowRef.current = null;
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;

    return () => {
      dialog?.close();
      restoreScroll();
    };
  }, []);

  const openMarPoints = () => {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    dialog.showModal();
    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  };

  return (
    <Section
      id="register-your-teams"
      className="scroll-mt-32 bg-linear-to-b from-white to-maroon-pale/50 py-14 sm:py-20"
    >
      <Container>
        <Reveal className="mx-auto max-w-6xl">
          <div className="grid overflow-hidden rounded-[32px] border border-maroon/10 bg-white shadow-[0_24px_80px_rgba(122,31,61,0.10)] lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative isolate flex flex-col overflow-hidden bg-linear-to-br from-[#351020] via-maroon to-[#a32c69] p-7 text-white sm:p-10 lg:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-36 -right-36 -z-10 size-96 rounded-full border-[45px] border-white/5"
              />
              <div className="w-fit rounded-2xl bg-white px-4 py-2 shadow-lg">
                <Image
                  src="/images/logos/hult-logo.png"
                  alt="Hult Prize and United Nations Office for Partnerships"
                  width={707}
                  height={353}
                  className="h-auto w-48"
                />
              </div>
              <p className="mt-8 font-body text-xs font-bold uppercase tracking-[0.16em] text-hult-pink-light">
                University of Calcutta · 2026–27
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Register your teams.
              </h2>
              <div className="mt-8 border-t border-white/20 pt-7">
                <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-hult-pink-light">
                  Registration fee
                </p>
                <p className="mt-4">
                  <strong className="font-display text-7xl font-bold leading-none tracking-[-0.06em] text-white sm:text-8xl">
                    ₹300
                  </strong>
                  <span className="mt-2 block font-body text-lg font-semibold text-white/85">
                    per team
                  </span>
                </p>
                <p className="mt-5 font-body text-sm font-medium leading-6 text-white/85">
                  Payment is required for team registration. Payment details are
                  provided inside the Google Form.
                </p>
              </div>
              <div className="mt-9 flex items-center gap-3 border-t border-white/20 pt-5 font-body text-xs font-semibold uppercase tracking-[0.16em] text-white/75 lg:mt-auto lg:pt-6">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-hult-pink-light"
                />
                Hult Prize OnCampus
              </div>
            </div>

            <div className="p-7 sm:p-10 lg:p-12">
              <div className="flex items-center gap-2 text-hult-pink-dark">
                <ShieldCheck className="size-5" aria-hidden="true" />
                <p className="font-body text-xs font-bold uppercase tracking-[0.16em]">
                  Before you register
                </p>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                Read the rules. Build your team.
              </h3>
              <p className="mt-5 border-l-2 border-hult-pink pl-5 font-body text-base leading-7 text-navy">
                <strong className="font-bold">
                  All participants must read all the rules in detail before
                  registering and ensure their team meets every required
                  eligibility and participation criterion.
                </strong>
              </p>
              <p className="mt-5 font-body text-sm leading-6 text-gray-dark">
                Ready to get started? Submit your team’s details through the
                Google Form.
              </p>

              <div className="mt-5 flex">
                <p className="inline-flex max-w-full flex-col gap-1 rounded-xl border border-hult-pink/20 bg-hult-pink-pale/60 px-4 py-3 font-body leading-5 text-hult-pink-dark">
                  <span className="text-xs font-semibold">
                    Last date of form submission:
                  </span>
                  <time
                    className="text-sm font-bold"
                    dateTime={competitionSchedule.registrationDeadline.dateTime}
                  >
                    {competitionSchedule.registrationDeadline.label}
                  </time>
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  href="https://forms.gle/ucebvgJPFTgdE3JGA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-13 gap-2 bg-maroon px-6 text-center text-white shadow-lg shadow-maroon/20 hover:bg-hult-pink-dark"
                >
                  Register your team
                  <ArrowUpRight
                    className="size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </Button>
                <Button
                  href="/brochure/official-brochure.pdf"
                  download
                  variant="outline"
                  className="min-h-13 gap-2 border-maroon/25 px-5 text-center text-maroon hover:bg-maroon-pale"
                >
                  <Download className="size-4 shrink-0" aria-hidden="true" />
                  Event Brochure
                </Button>
              </div>

              <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-navy/10 bg-blue-pale/60 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <Award
                    className="size-7 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-body text-sm font-bold text-navy">
                      Know your MAR points
                    </p>
                    <p className="mt-1 font-body text-xs leading-5 text-gray-dark">
                      View participation awards and course caps.
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={openMarPoints}
                  aria-haspopup="dialog"
                  aria-controls="mar-points-dialog"
                  className="min-h-11 shrink-0 gap-2 border-navy bg-navy px-4 text-xs text-white hover:border-maroon hover:bg-maroon"
                >
                  VIEW MAR POINTS
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      <dialog
        id="mar-points-dialog"
        ref={dialogRef}
        aria-labelledby="mar-points-title"
        onClose={restoreScroll}
        className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-[28px] border border-maroon/15 bg-white p-0 text-charcoal shadow-2xl backdrop:bg-navy/60 backdrop:backdrop-blur-sm"
      >
        <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-maroon/10 bg-white px-6 py-5 sm:px-8">
          <h2
            id="mar-points-title"
            className="font-display text-2xl font-bold tracking-tight text-navy"
          >
            Mandatory Additional Requirement (MAR) points
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close MAR points"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-light-gray text-navy transition-colors hover:bg-hult-pink-pale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hult-pink focus-visible:ring-offset-2"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="px-6 py-6 font-body text-base leading-7 text-gray-dark sm:px-8">
          <h3 className="mt-2 text-xl font-bold leading-7 text-navy">
            Representing CU in competitive events
          </h3>
          <p className="mt-3">Debate, quiz, hackathons, games and sports.</p>
          <p className="mt-2">
            <strong className="text-navy">Role:</strong> Participant
          </p>
          <table className="mt-6 w-full table-fixed border-collapse text-left text-sm leading-6">
            <caption className="sr-only">
              MAR point awards per event or entity and upper caps during the
              entire course for participants representing CU.
            </caption>
            <thead className="bg-navy text-white">
              <tr>
                <th
                  scope="col"
                  className="w-[38%] rounded-tl-xl px-3 py-3 font-semibold"
                >
                  Event level
                </th>
                <th scope="col" className="px-3 py-3 font-semibold">
                  Points per event / entity
                </th>
                <th
                  scope="col"
                  className="rounded-tr-xl px-3 py-3 font-semibold"
                >
                  Course cap
                </th>
              </tr>
            </thead>
            <tbody>
              {marPoints.map(({ level, award, cap }) => (
                <tr
                  key={level}
                  className="border-b border-navy/10 even:bg-blue-pale/50"
                >
                  <th scope="row" className="px-3 py-4 font-semibold text-navy">
                    {level}
                  </th>
                  <td className="px-3 py-4 tabular-nums">{award}</td>
                  <td className="px-3 py-4 tabular-nums">{cap}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm leading-6">
            The upper cap is the limit during the entire course.
          </p>
        </div>
      </dialog>
    </Section>
  );
}
