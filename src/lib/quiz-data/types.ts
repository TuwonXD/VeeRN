export type ExamTrack = "pnle" | "nclex";

export type ExamTrackInfo = {
  id: ExamTrack;
  label: string;
  eyebrow: string;
  title: string;
  highlight: string;
  tagline: string;
  description: string;
};

export type Question = {
  id: string;
  question: string;
  choices: string[];
  answer: number;
  rationale?: string;
};

export type TestBank = {
  id: string;
  title: string;
  description: string;
  questions: Question[];
};

export type Subject = {
  id: string;
  track?: ExamTrack;
  name: string;
  short: string;
  description: string;
  banks: TestBank[];
};
