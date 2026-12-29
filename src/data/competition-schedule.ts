export type CompetitionDate = {
  label: string;
  dateTime: string;
};

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function createCompetitionDate(dateTime: string): CompetitionDate {
  return {
    dateTime,
    label: dateFormatter.format(new Date(`${dateTime}T00:00:00Z`)),
  };
}

// Edit each date here once, using YYYY-MM-DD. Display labels are generated
// in UTC so server and browser time zones cannot shift the published date.
export const competitionSchedule = {
  registrationDeadline: createCompetitionDate("2027-01-05"),
  masterclasses: createCompetitionDate("2027-01-30"),
  pitchCompetition: createCompetitionDate("2027-01-31"),
  ageEligibilityCutoff: createCompetitionDate("2027-02-28"),
};
