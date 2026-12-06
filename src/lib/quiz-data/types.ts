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

export type QuestionType = "single" | "multiple" | "order";

export type Question = {
  id: string;
  type?: QuestionType;
  question: string;
  choices: string[];
  answer: number | number[];
  choiceRationales?: (string | undefined)[];
  rationale?: string;
  educationalObjective?: string;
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
