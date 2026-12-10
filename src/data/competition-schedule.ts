export type CompetitionDate = {
  label: string;
  dateTime: string;
};

// Keep published dates consistent across registration, announcements and timeline.
export const competitionSchedule = {
  registrationDeadline: {
    label: "22 December 2026",
    dateTime: "2026-12-22",
  },
  masterclasses: {
    label: "30 January 2027",
    dateTime: "2027-01-30",
  },
  pitchCompetition: {
    label: "31 January 2027",
    dateTime: "2027-01-31",
  },
} satisfies Record<string, CompetitionDate>;
