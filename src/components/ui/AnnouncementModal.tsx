"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { competitionSchedule } from "@/data/competition-schedule";

const ANNOUNCEMENT_SESSION_KEY = "hult-cu-team-registration-announcement";

interface AnnouncementModalProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  primaryHref?: string;
  secondaryHref?: string;
  eyebrow?: string;
}

export function AnnouncementModal({
  title = "Team registration is now open!",
  description = "Team registration for Hult Prize OnCampus 2026–27 at the University of Calcutta has started. Build your team, read the rules and register your venture.",
  primaryLabel = "Register your teams now",
  secondaryLabel = "About Hult Prize",
  primaryHref = "/team-registration",
  secondaryHref = "/about",
  eyebrow = "HULT PRIZE · 2026–27",
}: AnnouncementModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const restoreScrollRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    try {
      if (window.sessionStorage.getItem(ANNOUNCEMENT_SESSION_KEY)) return;
    } catch {
      // The announcement still works when browser storage is unavailable.
    }

    // Defer opening until hydration; cancel the first setup in React Strict Mode.
    const timer = window.setTimeout(() => {
      const previousOverflow = document.body.style.overflow;

      dialog.showModal();
      document.body.style.overflow = "hidden";
      restoreScrollRef.current = () => {
        document.body.style.overflow = previousOverflow;
      };

      try {
        window.sessionStorage.setItem(ANNOUNCEMENT_SESSION_KEY, "seen");
      } catch {
        // Storage restrictions should never prevent reading or closing the notice.
      }
    }, 0);

    return () => {
      window.clearTimeout(timer);
      dialog.close();
      restoreScrollRef.current?.();
      restoreScrollRef.current = null;
    };
  }, []);

  const closeModal = () => {
    dialogRef.current?.close();
  };

  const restoreScroll = () => {
    restoreScrollRef.current?.();
    restoreScrollRef.current = null;
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="announcement-title"
      aria-describedby="announcement-description announcement-registration-note"
      onClose={restoreScroll}
      className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-[600px] overflow-y-auto overscroll-contain rounded-[28px] border border-white/70 bg-linear-to-br from-blue-pale via-white to-hult-pink-pale p-0 text-charcoal shadow-[0_24px_80px_rgba(11,31,58,0.24)] backdrop:bg-navy/45 backdrop:backdrop-blur-sm"
    >
      <div
        aria-hidden="true"
        className="h-1.5 bg-linear-to-r from-navy via-hult-pink to-hult-pink-light"
      />

      <button
        type="button"
        onClick={closeModal}
        aria-label="Close announcement"
        className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full border border-charcoal/10 bg-white/70 text-charcoal transition-colors hover:bg-white hover:text-hult-pink-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hult-pink focus-visible:ring-offset-2"
      >
        <X className="size-5" aria-hidden="true" />
      </button>

      <div className="px-6 pb-7 pt-8 sm:px-10 sm:pb-10 sm:pt-9">
        <p className="mb-6 w-fit max-w-[calc(100%_-_2.5rem)] rounded-full border border-hult-pink/15 bg-hult-pink-pale px-3 py-2 font-body text-[11px] font-bold tracking-[0.12em] text-hult-pink-dark sm:text-xs">
          {eyebrow}
        </p>

        <h2
          id="announcement-title"
          className="text-balance font-display text-3xl font-bold leading-tight tracking-[-0.04em] text-navy sm:text-4xl"
        >
          {title}
        </h2>

        <p
          id="announcement-description"
          className="mt-5 font-body text-base leading-7 text-gray-dark"
        >
          {description}
        </p>

        <p
          id="announcement-registration-note"
          className="mt-4 font-body text-base leading-7 text-gray-dark"
        >
          Last date of form submission:{" "}
          <strong className="font-bold text-charcoal">
            <time dateTime={competitionSchedule.registrationDeadline.dateTime}>
              {competitionSchedule.registrationDeadline.label}
            </time>
          </strong>
          . Visit the Team Registration page to review eligibility requirements,
          competition rules and the registration form.
        </p>

        <p className="mt-5 font-body text-sm font-semibold text-hult-pink-dark">
          Your team. Your idea. Your impact.
          <span className="mt-1 block font-normal text-gray">
            Team Hult Prize
          </span>
        </p>

        <div className="my-6 h-px bg-charcoal/10" aria-hidden="true" />

        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <Link
            href={secondaryHref}
            onClick={closeModal}
            className="inline-flex min-h-12 min-w-0 items-center justify-center rounded-full border border-navy/15 bg-white/60 px-3 py-3 text-center font-body text-xs leading-5 sm:px-5 sm:text-sm font-semibold text-navy transition-colors hover:border-hult-pink/40 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hult-pink focus-visible:ring-offset-2"
          >
            <span className="text-balance">{secondaryLabel}</span>
          </Link>

          <Link
            href={primaryHref}
            onClick={closeModal}
            className="group inline-flex min-h-12 min-w-0 items-center justify-center gap-2 text-center rounded-full bg-hult-pink px-3 py-3 font-body text-xs leading-5 sm:px-5 sm:text-sm font-bold !text-white transition-colors hover:bg-hult-pink-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hult-pink focus-visible:ring-offset-2"
          >
            <span className="text-balance">{primaryLabel}</span>
            <ArrowUpRight
              className="hidden size-4 shrink-0 sm:block"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </dialog>
  );
}
