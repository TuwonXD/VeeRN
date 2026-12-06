import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Flag,
  GripVertical,
  LayoutGrid,
  Play,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { findBank, findSubject, type Question, type QuestionType } from "@/lib/quiz-data";
import { CorrectAnswerVideoModal } from "@/components/correct-answer-video-modal";
import { useSettings } from "@/lib/theme";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

type AnswerValue = number | number[];

/** Fisher-Yates shuffle — returns a new array, doesn't mutate the input. */
function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatTime(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

function getQuestionType(q: Question): QuestionType {
  if (q.type) return q.type;
  return Array.isArray(q.answer) ? "multiple" : "single";
}

function isAnswerCorrect(q: Question, userAns: AnswerValue | undefined): boolean {
  if (userAns === undefined) return false;
  const type = getQuestionType(q);
  if (type === "single") {
    return typeof userAns === "number" && typeof q.answer === "number" && userAns === q.answer;
  }
  if (!Array.isArray(userAns) || !Array.isArray(q.answer)) return false;
  if (userAns.length !== q.answer.length) return false;
  if (type === "order") {
    return q.answer.every((val, idx) => userAns[idx] === val);
  }
  return q.answer.every((val) => userAns.includes(val));
}

function formatCorrectKey(q: Question): string {
  const type = getQuestionType(q);
  if (type === "single" && typeof q.answer === "number") {
    return String.fromCharCode(65 + q.answer);
  }
  if (Array.isArray(q.answer)) {
    if (type === "order") {
      return q.answer.map((idx) => idx + 1).join(" → ");
    }
    return q.answer
      .slice()
      .sort((a, b) => a - b)
      .map((idx) => String.fromCharCode(65 + idx))
      .join(", ");
  }
  return "";
}

function formatAnswerSummary(q: Question, ans: AnswerValue | undefined): string {
  if (ans === undefined) return "Skipped";
  const type = getQuestionType(q);
  if (type === "single" && typeof ans === "number") {
    return `${String.fromCharCode(65 + ans)}. ${q.choices[ans] ?? ""}`;
  }
  if (Array.isArray(ans)) {
    if (type === "order") {
      return ans.map((idx) => `${idx + 1}`).join(" → ");
    }
    return ans
      .slice()
      .sort((a, b) => a - b)
      .map((idx) => `${String.fromCharCode(65 + idx)}. ${q.choices[idx] ?? ""}`)
      .join(" | ");
  }
  return "Skipped";
}

function moveArrayItem(arr: number[], from: number, to: number): number[] {
  if (to < 0 || to >= arr.length || from === to) return arr;
  const next = arr.slice();
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export const Route = createFileRoute("/quiz/$subjectId/$bankId")({
  loader: ({ params }) => {
    const subject = findSubject(params.subjectId);
    const bank = findBank(params.subjectId, params.bankId);
    if (!subject || !bank) throw notFound();
    return { subject, bank };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData ? `${loaderData.bank.title} — Goodluck, RNs` : "Quiz",
      },
      {
        name: "description",
        content: loaderData?.bank.description ?? "Answer questions and learn from each rationale.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: QuizPage,
});

function QuizPage() {
  const { subject, bank } = Route.useLoaderData();
  const bankTotal = bank.questions.length;

  const [started, setStarted] = useState(false);
  const [questionCount, setQuestionCount] = useState(Math.min(10, bankTotal));
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);

  const [index, setIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, AnswerValue>>({});
  const [draftSingles, setDraftSingles] = useState<Record<number, number>>({});
  const [draftMultiples, setDraftMultiples] = useState<Record<number, number[]>>({});
  const [draftOrders, setDraftOrders] = useState<Record<number, number[]>>({});
  const [draggedPos, setDraggedPos] = useState<number | null>(null);
  const [revealedQuestions, setRevealedQuestions] = useState<Record<number, boolean>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<number, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [done, setDone] = useState(false);
  const [showPalette, setShowPalette] = useState(false);

  const { correctAnswerVideo } = useSettings();
  const [showCorrectVideo, setShowCorrectVideo] = useState(false);

  useEffect(() => {
    if (!started || done) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [started, done]);

  const q = sessionQuestions[index];
  const total = sessionQuestions.length;
  const qType = q ? getQuestionType(q) : "single";

  const committedAnswer = userAnswers[index];
  const revealed = revealedQuestions[index] ?? false;
  const isFlagged = !!flaggedQuestions[index];
  const currentIsCorrect = q ? isAnswerCorrect(q, committedAnswer) : false;

  const currentSingleDraft = draftSingles[index];
  const currentMultipleDraft = draftMultiples[index] ?? [];
  const currentOrderDraft = useMemo(() => {
    if (!q) return [];
    if (Array.isArray(committedAnswer) && qType === "order") return committedAnswer;
    return draftOrders[index] ?? q.choices.map((_, i) => i);
  }, [q, qType, committedAnswer, draftOrders, index]);

  const answeredCount = Object.keys(userAnswers).length;
  const flaggedCount = Object.values(flaggedQuestions).filter(Boolean).length;
  const correctCount = useMemo(() => {
    return Object.entries(userAnswers).filter(([idx, ans]) => {
      const item = sessionQuestions[Number(idx)];
      return item ? isAnswerCorrect(item, ans) : false;
    }).length;
  }, [userAnswers, sessionQuestions]);

  const progress = useMemo(
    () => (total ? Math.round((answeredCount / total) * 100) : 0),
    [answeredCount, total],
  );

  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  function beginSession(count: number) {
    const shuffled = shuffle(bank.questions).slice(0, count);
    setSessionQuestions(shuffled);
    setIndex(0);
    setUserAnswers({});
    setDraftSingles({});
    setDraftMultiples({});
    setDraftOrders({});
    setDraggedPos(null);
    setRevealedQuestions({});
    setFlaggedQuestions({});
    setElapsedSeconds(0);
    setDone(false);
    setShowCorrectVideo(false);
    setShowPalette(false);
    setStarted(true);
  }

  function selectSingleOption(i: number) {
    if (revealed) return;
    setDraftSingles((prev) => ({ ...prev, [index]: i }));
  }

  function submitSingle() {
    if (revealed || !q) return;
    const picked = draftSingles[index];
    if (picked === undefined) return;
    setUserAnswers((prev) => ({ ...prev, [index]: picked }));
    setRevealedQuestions((prev) => ({ ...prev, [index]: true }));

    if (isAnswerCorrect(q, picked) && correctAnswerVideo) {
      setShowCorrectVideo(true);
    }
  }

  function toggleMultipleOption(i: number) {
    if (revealed) return;
    setDraftMultiples((prev) => {
      const cur = prev[index] ?? [];
      const next = cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i];
      return { ...prev, [index]: next };
    });
  }

  function submitMultiple() {
    if (revealed || !q) return;
    const picked = (draftMultiples[index] ?? []).slice().sort((a, b) => a - b);
    if (picked.length === 0) return;
    setUserAnswers((prev) => ({ ...prev, [index]: picked }));
    setRevealedQuestions((prev) => ({ ...prev, [index]: true }));

    if (isAnswerCorrect(q, picked) && correctAnswerVideo) {
      setShowCorrectVideo(true);
    }
  }

  function moveOrderStep(fromPos: number, toPos: number) {
    if (revealed || !q) return;
    setDraftOrders((prev) => {
      const base = prev[index] ?? q.choices.map((_, i) => i);
      return { ...prev, [index]: moveArrayItem(base, fromPos, toPos) };
    });
  }

  function submitOrder() {
    if (revealed || !q) return;
    const order = currentOrderDraft.slice();
    setUserAnswers((prev) => ({ ...prev, [index]: order }));
    setRevealedQuestions((prev) => ({ ...prev, [index]: true }));

    if (isAnswerCorrect(q, order) && correctAnswerVideo) {
      setShowCorrectVideo(true);
    }
  }

  function toggleFlag(i: number) {
    setFlaggedQuestions((prev) => ({ ...prev, [i]: !prev[i] }));
  }

  function next() {
    if (index + 1 >= total) {
      setDone(true);
      return;
    }
    setIndex((i) => i + 1);
    setDraggedPos(null);
    setShowCorrectVideo(false);
  }

  function prev() {
    if (index > 0) {
      setIndex((i) => i - 1);
      setDraggedPos(null);
      setShowCorrectVideo(false);
    }
  }

  function goToQuestion(i: number) {
    setIndex(i);
    setDraggedPos(null);
    setShowCorrectVideo(false);
  }

  function restart() {
    beginSession(questionCount);
  }

  function backToSetup() {
    setStarted(false);
    setDone(false);
  }

  const typeLabel =
    qType === "multiple"
      ? "Select All That Apply"
      : qType === "order"
        ? "Ordered Response"
        : "Single Choice";

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <div>
        <SiteHeader />
        <main className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 pb-16 pt-6">
          {/* Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
            <Link
              to="/subject/$subjectId"
              params={{ subjectId: subject.id }}
              className="inline-flex items-center gap-2 text-sm lg:text-base font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{subject.name}</span>
              <span className="text-xs lg:text-sm text-muted-foreground/70">({subject.short})</span>
            </Link>

            {started && !done && (
              <div className="flex items-center gap-2 lg:hidden">
                <div className="flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-medium tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  <span>{formatTime(elapsedSeconds)}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowPalette((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-accent cursor-pointer"
                  title="Toggle Question Table Navigator"
                >
                  <LayoutGrid className="h-3.5 w-3.5 text-primary" />
                  <span>Question Matrix</span>
                  <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[11px] text-primary">
                    {index + 1}/{total}
                  </span>
                </button>

                <div className="hidden sm:flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-1.5 text-xs">
                  <span className="text-muted-foreground">Score:</span>
                  <span className="font-semibold text-primary">{correctCount}</span>
                  <span className="text-muted-foreground">/ {answeredCount}</span>
                </div>
              </div>
            )}
          </div>

          {/* Mobile / Tablet Progress Bar */}
          {started && !done && (
            <div className="mt-4 lg:hidden">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                <span>Progress: {progress}% completed</span>
                <span>
                  {answeredCount} of {total} answered
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-primary transition-[width] duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Mobile / Tablet Collapsible Question Navigator */}
          {started && !done && showPalette && (
            <section className="mt-4 lg:hidden rounded-2xl border border-border bg-card p-4 sm:p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <LayoutGrid className="h-4 w-4 text-primary" />
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                    Question Navigator
                  </h3>
                </div>
                <NavigatorLegend />
              </div>

              <QuestionNavigatorGrid
                sessionQuestions={sessionQuestions}
                index={index}
                userAnswers={userAnswers}
                flaggedQuestions={flaggedQuestions}
                onSelect={goToQuestion}
                gridClassName="grid-cols-5 sm:grid-cols-10 gap-2"
              />
            </section>
          )}

          {/* Content Stages */}
          {bankTotal === 0 ? (
            <section className="mt-6 rounded-3xl border border-border bg-card p-6 lg:p-8 shadow-xs">
              <div className="max-w-[65ch] space-y-3">
                <span className="inline-block rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wider">
                  {subject.name}
                </span>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                  {bank.title}
                </h1>
                <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">
                  {bank.description}
                </p>
                <p className="pt-2 text-sm text-muted-foreground">
                  No questions have been added to this test bank yet.
                </p>
                <div className="pt-2">
                  <Link
                    to="/subject/$subjectId"
                    params={{ subjectId: subject.id }}
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-xs lg:text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to {subject.name}
                  </Link>
                </div>
              </div>
            </section>
          ) : !started ? (
            <SetupCard
              subjectName={subject.name}
              bankTitle={bank.title}
              bankDescription={bank.description}
              bankTotal={bankTotal}
              questionCount={questionCount}
              onChangeCount={setQuestionCount}
              onStart={() => beginSession(questionCount)}
            />
          ) : done ? (
            <ResultCard
              correct={correctCount}
              total={total}
              elapsedSeconds={elapsedSeconds}
              sessionQuestions={sessionQuestions}
              userAnswers={userAnswers}
              flaggedQuestions={flaggedQuestions}
              onRestart={restart}
              onChangeSettings={backToSetup}
              subjectId={subject.id}
            />
          ) : (
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px] lg:gap-8 lg:items-start">
              {/* Main Area: Question & Answer Options */}
              <section className="rounded-3xl border border-border bg-card p-6 lg:p-8 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4 mb-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-primary/15 px-3 py-1 text-xs lg:text-sm font-semibold text-primary">
                      Question {index + 1} of {total}
                    </span>
                    <span className="rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground">
                      {typeLabel}
                    </span>
                    <span className="text-xs lg:text-sm text-muted-foreground truncate max-w-[200px] sm:max-w-sm">
                      {bank.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleFlag(index)}
                      aria-pressed={isFlagged}
                      className={[
                        "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs lg:text-sm font-medium transition-colors cursor-pointer",
                        isFlagged
                          ? "border-amber-500/60 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                          : "border-border bg-background text-muted-foreground hover:bg-accent hover:text-foreground",
                      ].join(" ")}
                      title={isFlagged ? "Remove flag" : "Flag question for review"}
                    >
                      <Flag className={`h-3.5 w-3.5 ${isFlagged ? "fill-current" : ""}`} />
                      <span>{isFlagged ? "Flagged" : "Flag"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={prev}
                      disabled={index === 0}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs lg:text-sm font-medium text-foreground transition-colors hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      disabled={!revealed && userAnswers[index] === undefined}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs lg:text-sm font-medium text-foreground transition-colors hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <span className="hidden sm:inline">
                        {index + 1 >= total ? "Results" : "Next"}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Question Text (constrained to 60–75ch for readability) */}
                <h2 className="font-display text-xl sm:text-2xl lg:text-[26px] font-semibold leading-relaxed tracking-tight text-foreground max-w-[65ch] whitespace-pre-line">
                  {q.question}
                </h2>

                {/* Answer Options Area */}
                <div className="mt-6 lg:mt-8">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs lg:text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      {qType === "order"
                        ? "Arrange Steps in Order"
                        : qType === "multiple"
                          ? "Select All That Apply"
                          : "Select Your Answer"}
                    </span>
                    <span className="text-xs lg:text-sm text-muted-foreground">
                      {qType === "order"
                        ? `${q.choices.length} Steps · Use arrows or drag to reorder`
                        : qType === "multiple"
                          ? `${currentMultipleDraft.length} of ${q.choices.length} selected`
                          : `${q.choices.length} Choices`}
                    </span>
                  </div>

                  {/* SINGLE & MULTIPLE CHOICE */}
                  {qType !== "order" ? (
                    <div className="grid grid-cols-1 gap-3 lg:gap-4">
                      {q.choices.map((c: string, i: number) => {
                        const isCorrectOption =
                          qType === "single"
                            ? q.answer === i
                            : Array.isArray(q.answer) && q.answer.includes(i);
                        const isSelected =
                          qType === "single"
                            ? revealed
                              ? committedAnswer === i
                              : currentSingleDraft === i
                            : revealed
                              ? Array.isArray(committedAnswer) && committedAnswer.includes(i)
                              : currentMultipleDraft.includes(i);

                        let state: "idle" | "selected" | "correct" | "missed" | "wrong" | "muted" =
                          "idle";
                        if (revealed) {
                          if (isCorrectOption && isSelected) state = "correct";
                          else if (isCorrectOption && !isSelected)
                            state = qType === "single" ? "correct" : "missed";
                          else if (!isCorrectOption && isSelected) state = "wrong";
                          else state = "muted";
                        } else if (isSelected) {
                          state = "selected";
                        }

                        const optionRationale = q.choiceRationales?.[i];

                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() =>
                              qType === "single" ? selectSingleOption(i) : toggleMultipleOption(i)
                            }
                            disabled={revealed}
                            className={[
                              "group relative flex w-full items-start gap-4 rounded-2xl border p-4 lg:p-5 text-left transition-colors cursor-pointer disabled:cursor-default",
                              state === "idle" &&
                                "border-border bg-background/60 hover:border-primary/50 hover:bg-accent/40",
                              state === "selected" &&
                                "border-primary bg-primary/10 text-foreground ring-2 ring-primary/20",
                              state === "correct" &&
                                "border-success/60 bg-success/10 text-foreground ring-2 ring-success/20",
                              state === "missed" &&
                                "border-success/60 border-dashed bg-success/5 text-foreground",
                              state === "wrong" &&
                                "border-destructive/60 bg-destructive/10 text-foreground ring-2 ring-destructive/20",
                              state === "muted" &&
                                "border-border bg-card/60 text-muted-foreground opacity-85",
                            ]
                              .filter(Boolean)
                              .join(" ")}
                          >
                            {/* Choice Letter / Checkbox Cell */}
                            <span
                              className={[
                                "grid h-8 w-8 lg:h-9 lg:w-9 shrink-0 place-items-center rounded-xl border text-xs lg:text-sm font-bold transition-colors",
                                state === "correct" &&
                                  "border-success bg-success text-success-foreground",
                                state === "missed" && "border-success bg-success/20 text-success",
                                state === "wrong" &&
                                  "border-destructive bg-destructive text-destructive-foreground",
                                state === "selected" &&
                                  "border-primary bg-primary text-primary-foreground",
                                state === "idle" &&
                                  "border-border bg-card text-foreground group-hover:border-primary/50 group-hover:bg-primary group-hover:text-primary-foreground",
                                state === "muted" && "border-border bg-muted text-muted-foreground",
                              ]
                                .filter(Boolean)
                                .join(" ")}
                            >
                              {state === "correct" ||
                              (state === "selected" && qType === "multiple") ? (
                                <Check className="h-4 w-4 stroke-[3]" />
                              ) : state === "wrong" ? (
                                <X className="h-4 w-4 stroke-[3]" />
                              ) : (
                                String.fromCharCode(65 + i)
                              )}
                            </span>

                            {/* Choice Text & Per-Option Rationale */}
                            <div className="min-w-0 flex-1 space-y-2 pt-0.5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-sm sm:text-base lg:text-[17px] leading-relaxed">
                                  {qType === "multiple" && (
                                    <span className="font-semibold text-muted-foreground mr-1.5">
                                      {String.fromCharCode(65 + i)}.
                                    </span>
                                  )}
                                  {c}
                                </span>

                                {revealed && state === "missed" && (
                                  <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-[11px] font-semibold text-success">
                                    Correct (Missed)
                                  </span>
                                )}
                              </div>

                              {revealed && optionRationale && (
                                <div className="border-t border-border/50 pt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground max-w-[65ch]">
                                  <span className="font-semibold text-foreground/90">
                                    Option {String.fromCharCode(65 + i)} Rationale:{" "}
                                  </span>
                                  <span>{optionRationale}</span>
                                </div>
                              )}
                            </div>

                            {/* Status Icon */}
                            {(state === "correct" || state === "missed") && (
                              <CheckCircle2 className="h-5 w-5 shrink-0 text-success mt-1.5" />
                            )}
                            {state === "wrong" && (
                              <XCircle className="h-5 w-5 shrink-0 text-destructive mt-1.5" />
                            )}
                          </button>
                        );
                      })}

                      {!revealed && (
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={qType === "single" ? submitSingle : submitMultiple}
                            disabled={
                              qType === "single"
                                ? currentSingleDraft === undefined
                                : currentMultipleDraft.length === 0
                            }
                            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-xs transition-colors hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <Check className="h-4 w-4" />
                            <span>Confirm Answer</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* ORDERED RESPONSE */
                    <div className="space-y-3 lg:space-y-4">
                      {currentOrderDraft.map((optIdx, pos) => {
                        const expectedOptIdx = Array.isArray(q.answer) ? q.answer[pos] : -1;
                        const isPosCorrect = revealed && optIdx === expectedOptIdx;
                        const correctPos = Array.isArray(q.answer)
                          ? q.answer.indexOf(optIdx) + 1
                          : -1;
                        const optionRationale = q.choiceRationales?.[optIdx];

                        return (
                          <div
                            key={optIdx}
                            draggable={!revealed}
                            onDragStart={() => !revealed && setDraggedPos(pos)}
                            onDragOver={(e) => {
                              if (!revealed) e.preventDefault();
                            }}
                            onDrop={() => {
                              if (!revealed && draggedPos !== null) {
                                moveOrderStep(draggedPos, pos);
                                setDraggedPos(null);
                              }
                            }}
                            onDragEnd={() => setDraggedPos(null)}
                            className={[
                              "flex w-full items-start gap-3 sm:gap-4 rounded-2xl border p-4 lg:p-5 transition-colors",
                              !revealed &&
                                (draggedPos === pos
                                  ? "border-primary bg-primary/10"
                                  : "border-border bg-background/60"),
                              revealed &&
                                (isPosCorrect
                                  ? "border-success/60 bg-success/10 ring-2 ring-success/20"
                                  : "border-destructive/60 bg-destructive/10 ring-2 ring-destructive/20"),
                            ]
                              .filter(Boolean)
                              .join(" ")}
                          >
                            {!revealed && (
                              <span
                                className="hidden sm:grid h-9 w-5 shrink-0 place-items-center text-muted-foreground/70 cursor-grab"
                                aria-hidden="true"
                              >
                                <GripVertical className="h-4 w-4" />
                              </span>
                            )}

                            {/* Step Position Badge */}
                            <span
                              className={[
                                "grid h-8 w-8 lg:h-9 lg:w-9 shrink-0 place-items-center rounded-xl border text-xs lg:text-sm font-bold tabular-nums",
                                !revealed && "border-primary/40 bg-primary/10 text-primary",
                                revealed &&
                                  (isPosCorrect
                                    ? "border-success bg-success text-success-foreground"
                                    : "border-destructive bg-destructive text-destructive-foreground"),
                              ]
                                .filter(Boolean)
                                .join(" ")}
                            >
                              {pos + 1}
                            </span>

                            {/* Step Text & Rationale */}
                            <div className="min-w-0 flex-1 space-y-2 pt-0.5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-sm sm:text-base lg:text-[17px] leading-relaxed text-foreground">
                                  <span className="text-xs font-semibold text-muted-foreground mr-2">
                                    (Option {optIdx + 1})
                                  </span>
                                  {q.choices[optIdx]}
                                </span>

                                {revealed && (
                                  <span
                                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                      isPosCorrect
                                        ? "bg-success/15 text-success"
                                        : "bg-destructive/15 text-destructive"
                                    }`}
                                  >
                                    {isPosCorrect
                                      ? "Correct Position"
                                      : `Should be Step ${correctPos}`}
                                  </span>
                                )}
                              </div>

                              {revealed && optionRationale && (
                                <div className="border-t border-border/50 pt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground max-w-[65ch]">
                                  {optionRationale}
                                </div>
                              )}
                            </div>

                            {/* Move Up / Down Controls */}
                            {!revealed ? (
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => moveOrderStep(pos, pos - 1)}
                                  disabled={pos === 0}
                                  aria-label={`Move step ${pos + 1} up`}
                                  className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-accent disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                                >
                                  <ArrowUp className="h-4 w-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => moveOrderStep(pos, pos + 1)}
                                  disabled={pos === currentOrderDraft.length - 1}
                                  aria-label={`Move step ${pos + 1} down`}
                                  className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-accent disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                                >
                                  <ArrowDown className="h-4 w-4" />
                                </button>
                              </div>
                            ) : isPosCorrect ? (
                              <CheckCircle2 className="h-5 w-5 shrink-0 text-success mt-1.5" />
                            ) : (
                              <XCircle className="h-5 w-5 shrink-0 text-destructive mt-1.5" />
                            )}
                          </div>
                        );
                      })}

                      {!revealed && (
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={submitOrder}
                            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-xs transition-colors hover:opacity-90 cursor-pointer"
                          >
                            <Check className="h-4 w-4" />
                            <span>Confirm Order</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* General Rationale, Educational Objective & Next Box */}
                {revealed && (
                  <div
                    className={[
                      "mt-6 lg:mt-8 rounded-2xl border p-5 lg:p-6 transition-colors",
                      currentIsCorrect
                        ? "border-success/40 bg-success/5"
                        : "border-primary/30 bg-primary/5",
                    ].join(" ")}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/50 pb-3 mb-3">
                      <div className="flex items-center gap-2">
                        <Sparkles
                          className={`h-4 w-4 ${
                            currentIsCorrect ? "text-success" : "text-primary"
                          }`}
                        />
                        <span
                          className={`text-xs lg:text-sm font-bold uppercase tracking-wider ${
                            currentIsCorrect ? "text-success" : "text-primary"
                          }`}
                        >
                          {currentIsCorrect ? "Correct Answer!" : "Answer Rationale"}
                        </span>
                      </div>

                      <span className="text-xs lg:text-sm text-muted-foreground">
                        {qType === "order" ? "Correct Order: " : "Correct Key: "}
                        <strong className="text-foreground">{formatCorrectKey(q)}</strong>
                      </span>
                    </div>

                    <p className="text-sm lg:text-base font-medium text-foreground max-w-[68ch]">
                      {currentIsCorrect
                        ? "Great job! You answered this correctly."
                        : qType === "order"
                          ? `The correct order is: ${formatCorrectKey(q)}`
                          : qType === "multiple"
                            ? `The correct selections are: ${formatCorrectKey(q)}`
                            : `The correct answer is Option ${formatCorrectKey(q)}: ${
                                typeof q.answer === "number" ? q.choices[q.answer] : ""
                              }`}
                    </p>

                    {q.rationale && (
                      <div className="mt-4 rounded-xl bg-background/80 border border-border/60 p-4 lg:p-5 text-xs sm:text-sm lg:text-[15px] leading-relaxed text-foreground/90">
                        <p className="font-semibold text-primary mb-1.5">General Rationale:</p>
                        <p className="max-w-[68ch] whitespace-pre-line">{q.rationale}</p>
                      </div>
                    )}

                    {q.educationalObjective && (
                      <div className="mt-3 rounded-xl bg-background/80 border border-border/60 p-4 lg:p-5 text-xs sm:text-sm lg:text-[15px] leading-relaxed text-foreground/90">
                        <p className="font-semibold text-primary mb-1.5">Educational Objective:</p>
                        <p className="max-w-[68ch] whitespace-pre-line">{q.educationalObjective}</p>
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={prev}
                        disabled={index === 0}
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-xs lg:text-sm font-semibold transition-colors hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Previous Question
                      </button>

                      <button
                        type="button"
                        onClick={next}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-xs lg:text-sm font-semibold text-primary-foreground shadow-xs transition-colors hover:opacity-90 cursor-pointer"
                      >
                        <span>{index + 1 >= total ? "View Final Results" : "Next Question"}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </section>

              {/* Desktop Side Panel: Progress, Timer, Score, Question Navigator */}
              <aside className="hidden lg:block lg:sticky lg:top-20">
                <div className="rounded-3xl border border-border bg-card p-6 shadow-xs space-y-6">
                  {/* Timer & Score */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-border bg-background/60 p-4">
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        <Clock className="h-3.5 w-3.5 text-primary" />
                        <span>Timer</span>
                      </div>
                      <p className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground tabular-nums">
                        {formatTime(elapsedSeconds)}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-background/60 p-4">
                      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        <span>Score</span>
                        <span className="text-primary tabular-nums">{accuracy}%</span>
                      </div>
                      <p className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground tabular-nums">
                        <span className="text-primary">{correctCount}</span>
                        <span className="text-base font-normal text-muted-foreground">
                          /{answeredCount}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="border-t border-border/60 pt-5">
                    <div className="flex items-center justify-between text-xs font-medium text-muted-foreground mb-2">
                      <span>Session Progress</span>
                      <span className="font-semibold text-foreground tabular-nums">
                        {answeredCount}/{total} ({progress}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full bg-primary transition-[width] duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Question Navigator */}
                  <div className="border-t border-border/60 pt-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <LayoutGrid className="h-4 w-4 text-primary" />
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                          Question Navigator
                        </h3>
                      </div>
                      {flaggedCount > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                          <Flag className="h-3 w-3 fill-current" />
                          {flaggedCount}
                        </span>
                      )}
                    </div>

                    <QuestionNavigatorGrid
                      sessionQuestions={sessionQuestions}
                      index={index}
                      userAnswers={userAnswers}
                      flaggedQuestions={flaggedQuestions}
                      onSelect={goToQuestion}
                      gridClassName="grid-cols-5 xl:grid-cols-6 gap-2 max-h-[280px] overflow-y-auto p-1 scrollbar-thin"
                    />

                    <div className="border-t border-border/60 pt-3">
                      <NavigatorLegend />
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </main>
      </div>

      <SiteFooter />

      {showCorrectVideo && (
        <CorrectAnswerVideoModal onContinue={() => setShowCorrectVideo(false)} />
      )}
    </div>
  );
}

function NavigatorLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-primary" /> Current
      </span>
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-success/80" /> Correct
      </span>
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/80" /> Wrong
      </span>
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full border border-border bg-background" /> Unanswered
      </span>
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Flagged
      </span>
    </div>
  );
}

function QuestionNavigatorGrid({
  sessionQuestions,
  index,
  userAnswers,
  flaggedQuestions,
  onSelect,
  gridClassName,
}: {
  sessionQuestions: Question[];
  index: number;
  userAnswers: Record<number, AnswerValue>;
  flaggedQuestions: Record<number, boolean>;
  onSelect: (i: number) => void;
  gridClassName: string;
}) {
  return (
    <div className={`grid ${gridClassName}`}>
      {sessionQuestions.map((item, i) => {
        const isCurrent = index === i;
        const isAnswered = userAnswers[i] !== undefined;
        const isCorrect = isAnswerCorrect(item, userAnswers[i]);
        const isFlagged = !!flaggedQuestions[i];

        let btnClass =
          "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground";
        if (isCurrent) {
          btnClass =
            "border-primary bg-primary text-primary-foreground font-bold shadow-xs ring-2 ring-primary/30";
        } else if (isAnswered) {
          btnClass = isCorrect
            ? "border-success/60 bg-success/15 text-success font-semibold"
            : "border-destructive/60 bg-destructive/15 text-destructive font-semibold";
        } else if (isFlagged) {
          btnClass =
            "border-amber-500/70 bg-amber-500/10 text-foreground font-semibold hover:border-amber-500";
        }

        const statusText = isCurrent
          ? "current"
          : isAnswered
            ? isCorrect
              ? "answered correct"
              : "answered wrong"
            : "unanswered";

        return (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(i)}
            className={`relative grid h-9 w-full place-items-center rounded-lg border text-xs tabular-nums transition-colors cursor-pointer ${btnClass}`}
            title={`Question ${i + 1} (${statusText}${isFlagged ? ", flagged" : ""})`}
            aria-label={`Question ${i + 1}, ${statusText}${isFlagged ? ", flagged" : ""}`}
          >
            {i + 1}
            {isFlagged && (
              <span
                aria-hidden="true"
                className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border border-card bg-amber-500"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

function SetupCard({
  subjectName,
  bankTitle,
  bankDescription,
  bankTotal,
  questionCount,
  onChangeCount,
  onStart,
}: {
  subjectName: string;
  bankTitle: string;
  bankDescription: string;
  bankTotal: number;
  questionCount: number;
  onChangeCount: (n: number) => void;
  onStart: () => void;
}) {
  const presets = [5, 10, 15, 20, 25, 30, 40, 50].filter((n) => n < bankTotal);

  return (
    <div className="mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8 lg:items-start">
      {/* Main Setup Configuration Card */}
      <section className="rounded-3xl border border-border bg-card p-6 lg:p-8 shadow-xs">
        <div className="border-b border-border/60 pb-5 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wider">
              {subjectName}
            </span>
            <span className="text-xs lg:text-sm text-muted-foreground">• Test Bank Setup</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug tracking-tight">
            {bankTitle}
          </h1>
          <p className="mt-2 text-sm lg:text-base text-muted-foreground leading-relaxed max-w-[65ch]">
            {bankDescription}
          </p>
        </div>

        {/* Question Count Matrix */}
        <div>
          <label
            htmlFor="question-count"
            className="text-xs lg:text-sm font-semibold uppercase tracking-wider text-muted-foreground"
          >
            Select Number of Questions
          </label>

          <div className="mt-4 grid grid-cols-3 sm:grid-cols-5 xl:grid-cols-9 gap-2">
            {presets.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => onChangeCount(n)}
                className={[
                  "rounded-xl border py-2.5 text-xs lg:text-sm font-semibold transition-colors cursor-pointer",
                  questionCount === n
                    ? "border-primary bg-primary text-primary-foreground shadow-xs ring-2 ring-primary/20"
                    : "border-border bg-background text-foreground hover:border-primary/50 hover:bg-accent/40",
                ].join(" ")}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onChangeCount(bankTotal)}
              className={[
                "col-span-3 sm:col-span-2 xl:col-span-1 rounded-xl border py-2.5 text-xs lg:text-sm font-semibold transition-colors cursor-pointer",
                questionCount === bankTotal
                  ? "border-primary bg-primary text-primary-foreground shadow-xs ring-2 ring-primary/20"
                  : "border-border bg-background text-foreground hover:border-primary/50 hover:bg-accent/40",
              ].join(" ")}
            >
              All ({bankTotal})
            </button>
          </div>

          <div className="mt-5 flex items-center gap-4 rounded-xl border border-border bg-background/50 p-4">
            <input
              id="question-count"
              type="range"
              min={1}
              max={bankTotal}
              step={1}
              value={questionCount}
              onChange={(e) => onChangeCount(Number(e.target.value))}
              className="h-2 w-full flex-1 cursor-pointer appearance-none rounded-full bg-muted accent-primary"
            />
            <span className="w-20 shrink-0 rounded-lg bg-primary/10 py-1.5 text-center text-xs lg:text-sm font-bold text-primary tabular-nums">
              {questionCount} Qs
            </span>
          </div>
        </div>

        <button
          onClick={onStart}
          disabled={questionCount < 1}
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground shadow-xs transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer sm:w-auto lg:hidden"
        >
          <Play className="h-4 w-4 fill-current" />
          Start Review Session
        </button>
      </section>

      {/* Side Summary Card */}
      <aside className="mt-6 lg:mt-0 rounded-3xl border border-border bg-card p-6 shadow-xs space-y-6">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Session Overview
          </h2>
          <div className="rounded-2xl border border-border bg-background/60 p-3">
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium text-xs lg:text-sm text-muted-foreground py-3">
                    Total Available Pool
                  </TableCell>
                  <TableCell className="font-semibold text-xs lg:text-sm text-foreground text-right py-3">
                    {bankTotal} Questions
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-xs lg:text-sm text-muted-foreground py-3">
                    Questions Selected
                  </TableCell>
                  <TableCell className="font-semibold text-xs lg:text-sm text-primary text-right py-3">
                    {questionCount} Questions
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-xs lg:text-sm text-muted-foreground py-3">
                    Order
                  </TableCell>
                  <TableCell className="text-xs lg:text-sm text-muted-foreground text-right py-3">
                    Randomized Shuffle
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>

        <button
          onClick={onStart}
          disabled={questionCount < 1}
          className="hidden lg:inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm lg:text-base font-semibold text-primary-foreground shadow-xs transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          <Play className="h-4 w-4 fill-current" />
          Start Review Session
        </button>
      </aside>
    </div>
  );
}

function ResultCard({
  correct,
  total,
  elapsedSeconds,
  sessionQuestions,
  userAnswers,
  flaggedQuestions,
  onRestart,
  onChangeSettings,
  subjectId,
}: {
  correct: number;
  total: number;
  elapsedSeconds: number;
  sessionQuestions: Question[];
  userAnswers: Record<number, AnswerValue>;
  flaggedQuestions: Record<number, boolean>;
  onRestart: () => void;
  onChangeSettings: () => void;
  subjectId: string;
}) {
  const [filter, setFilter] = useState<"all" | "incorrect" | "correct" | "flagged">("all");
  const [expandedRationale, setExpandedRationale] = useState<Record<number, boolean>>({});

  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  const incorrectCount = total - correct;
  const flaggedCount = Object.values(flaggedQuestions).filter(Boolean).length;

  const toggleRationale = (idx: number) => {
    setExpandedRationale((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const filteredQuestions = sessionQuestions
    .map((q, idx) => ({
      q,
      idx,
      userAns: userAnswers[idx],
      isFlagged: !!flaggedQuestions[idx],
    }))
    .filter((item) => {
      const isCorrect = isAnswerCorrect(item.q, item.userAns);
      if (filter === "correct") return isCorrect;
      if (filter === "incorrect") return !isCorrect;
      if (filter === "flagged") return item.isFlagged;
      return true;
    });

  const msg =
    pct >= 80
      ? "Outstanding score! You have solid mastery in this topic."
      : pct >= 60
        ? "Good effort! Review the questions you missed to master the concepts."
        : "Keep practicing! Every rationale is an opportunity to strengthen your knowledge.";

  return (
    <section className="mt-6 grid grid-cols-1 lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)] gap-6 lg:gap-8 lg:items-start">
      {/* Left Side: Score Summary */}
      <aside className="rounded-3xl border border-border bg-card p-6 shadow-xs space-y-6 lg:sticky lg:top-20">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-bold text-primary uppercase tracking-wider">
              Session Complete
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-foreground tabular-nums">
              {correct}
              <span className="text-muted-foreground font-normal text-2xl">/{total}</span>
            </h2>
            <span className="rounded-xl bg-primary/10 px-3 py-1 text-xs lg:text-sm font-bold text-primary tabular-nums">
              {pct}% Score
            </span>
          </div>

          <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-[42ch]">{msg}</p>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 gap-3 border-t border-border/60 pt-5">
          <div className="rounded-2xl border border-border bg-background/60 p-3 text-center">
            <span className="text-[11px] uppercase font-bold text-muted-foreground block">
              Total
            </span>
            <span className="mt-0.5 block text-lg font-bold text-foreground tabular-nums">
              {total}
            </span>
          </div>
          <div className="rounded-2xl border border-border bg-background/60 p-3 text-center">
            <span className="text-[11px] uppercase font-bold text-muted-foreground block">
              Time
            </span>
            <span className="mt-0.5 block text-lg font-bold text-foreground tabular-nums">
              {formatTime(elapsedSeconds)}
            </span>
          </div>
          <div className="rounded-2xl border border-success/30 bg-success/5 p-3 text-center">
            <span className="text-[11px] uppercase font-bold text-success block">Correct</span>
            <span className="mt-0.5 block text-lg font-bold text-success tabular-nums">
              {correct}
            </span>
          </div>
          <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-3 text-center">
            <span className="text-[11px] uppercase font-bold text-destructive block">
              Incorrect
            </span>
            <span className="mt-0.5 block text-lg font-bold text-destructive tabular-nums">
              {incorrectCount}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2.5 border-t border-border/60 pt-5">
          <button
            onClick={onRestart}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-xs transition-colors hover:opacity-90 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={onChangeSettings}
              className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-3 py-2.5 text-xs lg:text-sm font-semibold text-foreground transition-colors hover:bg-accent cursor-pointer"
            >
              Change Count
            </button>
            <Link
              to="/subject/$subjectId"
              params={{ subjectId }}
              className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-3 py-2.5 text-xs lg:text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              Back to Banks
            </Link>
          </div>
        </div>
      </aside>

      {/* Right Side: Per-Question Review List */}
      <div className="rounded-3xl border border-border bg-card p-6 lg:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
          <div>
            <h3 className="font-display text-lg lg:text-xl font-bold tracking-tight text-foreground">
              Question Breakdown &amp; Review
            </h3>
            <p className="mt-1 text-xs lg:text-sm text-muted-foreground">
              Review every answered question, your selected option, and clinical rationales.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-border bg-background/60 p-1 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={[
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                filter === "all"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              All ({total})
            </button>
            <button
              type="button"
              onClick={() => setFilter("incorrect")}
              className={[
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                filter === "incorrect"
                  ? "bg-destructive text-destructive-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              Mistakes ({incorrectCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter("correct")}
              className={[
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                filter === "correct"
                  ? "bg-success text-success-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              Correct ({correct})
            </button>
            {flaggedCount > 0 && (
              <button
                type="button"
                onClick={() => setFilter("flagged")}
                className={[
                  "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  filter === "flagged"
                    ? "bg-amber-500 text-white font-semibold"
                    : "text-muted-foreground hover:text-foreground",
                ].join(" ")}
              >
                Flagged ({flaggedCount})
              </button>
            )}
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="rounded-2xl border border-border bg-background/40 py-12 text-center text-sm text-muted-foreground">
            No questions match the selected filter.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredQuestions.map(({ q, idx, userAns, isFlagged }) => {
              const type = getQuestionType(q);
              const isCorrect = isAnswerCorrect(q, userAns);
              const isExpanded = !!expandedRationale[idx];

              return (
                <article
                  key={idx}
                  className="rounded-2xl border border-border bg-background/60 p-4 sm:p-5 lg:p-6 space-y-4"
                >
                  {/* Item Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-lg border border-border bg-card px-2 text-xs font-bold text-foreground tabular-nums">
                        #{idx + 1}
                      </span>

                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-semibold text-success">
                          <Check className="h-3 w-3" /> Correct
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-destructive/15 px-2.5 py-0.5 text-xs font-semibold text-destructive">
                          <X className="h-3 w-3" /> Wrong
                        </span>
                      )}

                      {isFlagged && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                          <Flag className="h-3 w-3 fill-current" /> Flagged
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleRationale(idx)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-primary hover:bg-accent transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? "Hide Details" : "View Rationale"}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Full Question Text */}
                  <p className="text-sm sm:text-base lg:text-[17px] font-medium leading-relaxed text-foreground max-w-[65ch] whitespace-pre-line">
                    {q.question}
                  </p>

                  {/* Answer Summary Comparison */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs lg:text-sm">
                    <div
                      className={`rounded-xl border p-3 ${
                        userAns === undefined
                          ? "border-border bg-card text-muted-foreground"
                          : isCorrect
                            ? "border-success/40 bg-success/10 text-foreground"
                            : "border-destructive/40 bg-destructive/10 text-foreground"
                      }`}
                    >
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
                        Your Choice
                      </span>
                      <span className={userAns === undefined ? "italic" : "font-medium"}>
                        {formatAnswerSummary(q, userAns)}
                      </span>
                    </div>

                    <div className="rounded-xl border border-border bg-card p-3">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
                        Correct Answer
                      </span>
                      <span className="font-medium text-foreground">
                        {formatAnswerSummary(q, q.answer)}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Choices & Rationales */}
                  {isExpanded && (
                    <div className="rounded-xl border border-primary/25 bg-card p-4 lg:p-5 space-y-4">
                      {type === "order" && Array.isArray(q.answer) ? (
                        <div className="space-y-2">
                          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            Correct Sequence
                          </p>
                          {q.answer.map((optIdx, stepPos) => (
                            <div
                              key={optIdx}
                              className="rounded-lg border border-success/50 bg-success/10 p-3 text-xs lg:text-sm space-y-1"
                            >
                              <div className="flex items-center gap-2 font-semibold text-success">
                                <span>
                                  Step {stepPos + 1} (Option {optIdx + 1}):
                                </span>
                                <span className="text-foreground font-medium">
                                  {q.choices[optIdx]}
                                </span>
                              </div>
                              {q.choiceRationales?.[optIdx] && (
                                <p className="text-xs text-muted-foreground">
                                  {q.choiceRationales[optIdx]}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 gap-2">
                          {q.choices.map((c, cIdx) => {
                            const isCorrectOpt =
                              type === "single"
                                ? q.answer === cIdx
                                : Array.isArray(q.answer) && q.answer.includes(cIdx);
                            const isUserOpt =
                              type === "single"
                                ? userAns === cIdx
                                : Array.isArray(userAns) && userAns.includes(cIdx);

                            return (
                              <div
                                key={cIdx}
                                className={`rounded-lg border p-3 text-xs lg:text-sm space-y-1.5 ${
                                  isCorrectOpt
                                    ? "border-success/60 bg-success/10 text-success"
                                    : isUserOpt
                                      ? "border-destructive/60 bg-destructive/10 text-destructive"
                                      : "border-border/60 bg-muted/30 text-muted-foreground"
                                }`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className="font-bold">
                                    {String.fromCharCode(65 + cIdx)}.
                                  </span>
                                  <span className={`flex-1 ${isCorrectOpt ? "font-semibold" : ""}`}>
                                    {c}
                                  </span>
                                  {isCorrectOpt && (
                                    <CheckCircle2 className="h-4 w-4 text-success ml-auto shrink-0" />
                                  )}
                                  {isUserOpt && !isCorrectOpt && (
                                    <XCircle className="h-4 w-4 text-destructive ml-auto shrink-0" />
                                  )}
                                </div>
                                {q.choiceRationales?.[cIdx] && (
                                  <p className="text-xs leading-relaxed text-muted-foreground pl-6">
                                    {q.choiceRationales[cIdx]}
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {q.rationale && (
                        <div className="rounded-lg bg-muted/40 p-4 text-xs sm:text-sm lg:text-[15px] leading-relaxed text-foreground/90">
                          <span className="font-bold text-primary block mb-1">
                            General Rationale:
                          </span>
                          <p className="max-w-[68ch] whitespace-pre-line">{q.rationale}</p>
                        </div>
                      )}

                      {q.educationalObjective && (
                        <div className="rounded-lg bg-muted/40 p-4 text-xs sm:text-sm lg:text-[15px] leading-relaxed text-foreground/90">
                          <span className="font-bold text-primary block mb-1">
                            Educational Objective:
                          </span>
                          <p className="max-w-[68ch] whitespace-pre-line">
                            {q.educationalObjective}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
