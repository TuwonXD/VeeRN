import type { ExamTrack, ExamTrackInfo, Subject } from "./types";
import { msnSubject } from "./msn";
import { maternSubject } from "./matern";
import { psychSubject } from "./psych";
import { chnSubject } from "./chn";
import { fonSubject } from "./fon";
import { pharmaSubject } from "./pharma";
import { supplaSubject } from "./suppla";
import { rconeSubject } from "./rc-one";
import { rcfiveSubject } from "./rc-five";
import { nclexSubjects as rawNclexSubjects } from "./nclex";

export * from "./types";
export { msnSubject } from "./msn";
export { maternSubject } from "./matern";
export { psychSubject } from "./psych";
export { chnSubject } from "./chn";
export { fonSubject } from "./fon";
export { pharmaSubject } from "./pharma";
export { supplaSubject } from "./suppla";
export { rconeSubject } from "./rc-one";
export { rcfiveSubject } from "./rc-five";

export const EXAM_TRACKS: Record<ExamTrack, ExamTrackInfo> = {
  pnle: {
    id: "pnle",
    label: "PNLE",
    eyebrow: "PNLE Board Exam Review",
    title: "To Top &",
    highlight: "Pass the PNLE",
    tagline: "First Take, Last Take, No Retakes!",
    description:
      "Philippine Nurse Licensure Examination subjects, pre-board recalls, and detailed clinical rationales.",
  },
  nclex: {
    id: "nclex",
    label: "NCLEX",
    eyebrow: "NCLEX-RN Exam Review",
    title: "Master the",
    highlight: "NCLEX-RN",
    tagline: "Clinical Judgment & Client Needs Mastery",
    description:
      "Dedicated NCLEX-RN client needs categories and test banks tailored for international licensure prep.",
  },
};

const rawPnleSubjects: Subject[] = [
  msnSubject,
  maternSubject,
  psychSubject,
  chnSubject,
  fonSubject,
  pharmaSubject,
  supplaSubject,
  rconeSubject,
  rcfiveSubject,
];

export const pnleSubjects: Subject[] = rawPnleSubjects.map((s) => ({
  ...s,
  track: "pnle",
}));

export const nclexSubjects: Subject[] = rawNclexSubjects.map((s) => ({
  ...s,
  track: "nclex",
}));

export const subjects: Subject[] = [...pnleSubjects, ...nclexSubjects];

export function getSubjectsByTrack(track: ExamTrack): Subject[] {
  return track === "nclex" ? nclexSubjects : pnleSubjects;
}

export function findSubject(id: string) {
  return subjects.find((s) => s.id === id);
}

export function findBank(subjectId: string, bankId: string) {
  return findSubject(subjectId)?.banks.find((b) => b.id === bankId);
}
