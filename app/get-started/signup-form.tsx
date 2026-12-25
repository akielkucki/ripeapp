"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  useActionState,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { buttonClass } from "@/components/button";
import { Plate } from "@/components/plate";
import { bases } from "@/lib/bases";
import { goals, plans } from "@/lib/site";
import { submitSignup, type SignupState } from "./actions";

const ages = [
  { id: "under-18", name: "Under 18" },
  { id: "18-24", name: "18 to 24" },
  { id: "25-plus", name: "25 or older" },
];

const titles = [
  "What do you want to change first?",
  "Which food could you eat every week?",
  "How much help would you like?",
  "Where should we send it?",
];

const field =
  "mt-2 w-full rounded-2xl border-2 border-cocoa/25 bg-white px-5 py-4 text-lg focus:border-orange-deep focus:outline-none";

function pick(value: string | null, options: readonly { id: string }[]) {
  return options.some((option) => option.id === value) ? (value as string) : "";
}

function Choice({
  name,
  value,
  selected,
  onSelect,
  children,
  className = "",
}: {
  name: string;
  value: string;
  selected: string;
  onSelect: (value: string) => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label
      className={`block cursor-pointer rounded-3xl border-3 border-transparent bg-white transition-colors duration-150 hover:border-apricot has-checked:border-orange has-checked:bg-butter has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-cocoa ${className}`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={selected === value}
        onChange={() => onSelect(value)}
        className="sr-only"
      />
      {children}
    </label>
  );
}

/**
 * Next.js keeps visited pages alive in the background, form state included.
 * A new link (say, a different goal) or a finished sign-up should start fresh.
 */
export function SignupForm() {
  const params = useSearchParams();
  const [round, setRound] = useState(0);
  const restart = useCallback(() => setRound((current) => current + 1), []);

  return (
    <Questions
      key={`${params}-${round}`}
      goal={params.get("goal")}
      base={params.get("base")}
      plan={params.get("plan")}
      onLeaveFinished={restart}
    />
  );
}

function Questions({
  goal,
  base,
  plan,
  onLeaveFinished,
}: {
  goal: string | null;
  base: string | null;
  plan: string | null;
  onLeaveFinished: () => void;
}) {
  const [answers, setAnswers] = useState(() => ({
    goal: pick(goal, goals),
    base: pick(base, bases),
    plan: pick(plan, plans),
    age: "",
    name: "",
    email: "",
    guardianEmail: "",
    notes: "",
  }));
  // Skip the first question if the visitor already answered it on the home page.
  const [step, setStep] = useState(answers.goal ? 1 : 0);
  const [state, formAction, pending] = useActionState<SignupState, FormData>(
    submitSignup,
    {
      status: "idle",
    },
  );
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step, state.status]);

  // Effects clean up when the page is hidden, which is when the visitor leaves.
  const finished = state.status === "done";
  useEffect(() => {
    if (finished) return onLeaveFinished;
  }, [finished, onLeaveFinished]);

  function set(key: keyof typeof answers) {
    return (value: string) =>
      setAnswers((current) => ({ ...current, [key]: value }));
  }

  function go(next: number) {
    moved.current = true;
    setStep(next);
  }

  if (finished) {
    const chosen = bases.find((item) => item.id === answers.base) ?? bases[0];
    return (
      <div className="wrap flex flex-col items-center pt-8 text-center">
        <Plate src={chosen.photo} alt="" sizes="16rem" className="w-64" />
        <h1
          ref={heading}
          tabIndex={-1}
          className="display display-lg mt-10 max-w-[14ch] outline-none"
        >
          You&apos;re in, {state.name}
        </h1>
        <p className="mt-6 max-w-[30rem] text-xl">
          We&apos;ll email your next step to {state.email}.
        </p>
        <Link href="/" className={`${buttonClass("cocoa")} mt-10`}>
          Back to site
        </Link>
      </div>
    );
  }

  const ready = [answers.goal, answers.base, answers.plan][step];
  const last = step === titles.length - 1;

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!last) {
          event.preventDefault();
          if (ready) go(step + 1);
        } else {
          moved.current = true;
        }
      }}
      className="wrap max-w-[56rem]! pt-6"
    >
      {/* Answers from earlier steps travel with the last one. */}
      {last && (
        <>
          <input type="hidden" name="goal" value={answers.goal} />
          <input type="hidden" name="base" value={answers.base} />
          <input type="hidden" name="plan" value={answers.plan} />
        </>
      )}

      <div
        role="progressbar"
        aria-label="Sign-up progress"
        aria-valuemin={1}
        aria-valuemax={titles.length}
        aria-valuenow={step + 1}
        className="flex gap-2"
      >
        {titles.map((title, index) => (
          <span
            key={title}
            className={`h-3 flex-1 rounded-full transition-colors duration-300 ${index <= step ? "bg-orange" : "bg-peach"}`}
          />
        ))}
      </div>

      <h1
        ref={heading}
        tabIndex={-1}
        id="question"
        className="display display-lg mt-14 max-w-[15ch] outline-none"
      >
        {titles[step]}
      </h1>

      <div
        role={last ? undefined : "radiogroup"}
        aria-labelledby="question"
        className="mt-12"
      >
        {step === 0 && (
          <div className="grid gap-3 sm:grid-cols-2">
            {goals.map((item) => (
              <Choice
                key={item.id}
                name="goal-choice"
                value={item.id}
                selected={answers.goal}
                onSelect={set("goal")}
                className="px-7 py-6 text-2xl font-medium"
              >
                {item.name}
              </Choice>
            ))}
          </div>
        )}

        {step === 1 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {bases.map((item) => (
              <Choice
                key={item.id}
                name="base-choice"
                value={item.id}
                selected={answers.base}
                onSelect={set("base")}
                className="p-5 text-center text-lg font-medium sm:p-6"
              >
                <Plate
                  src={item.photo}
                  alt=""
                  sizes="11rem"
                  className="mx-auto mb-5 w-full max-w-40"
                />
                {item.name}
              </Choice>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-3">
            {plans.map((item) => (
              <Choice
                key={item.id}
                name="plan-choice"
                value={item.id}
                selected={answers.plan}
                onSelect={set("plan")}
                className="px-7 py-6"
              >
                <span className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <span className="text-2xl font-medium">{item.name}</span>
                  {item.price && <span className="text-xl">{item.price}</span>}
                </span>
                <span className="mt-2 block max-w-[38rem]">{item.pitch}</span>
              </Choice>
            ))}
          </div>
        )}

        {last && (
          <div className="grid gap-7">
            <fieldset>
              <legend className="font-medium">Your age</legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {ages.map((age) => (
                  <Choice
                    key={age.id}
                    name="age"
                    value={age.id}
                    selected={answers.age}
                    onSelect={set("age")}
                    className="px-6 py-4 text-lg font-medium"
                  >
                    {age.name}
                  </Choice>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-7 sm:grid-cols-2">
              <label className="font-medium">
                First name
                <input
                  name="name"
                  autoComplete="given-name"
                  required
                  maxLength={80}
                  value={answers.name}
                  onChange={(event) => set("name")(event.target.value)}
                  className={field}
                />
              </label>
              <label className="font-medium">
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={200}
                  value={answers.email}
                  onChange={(event) => set("email")(event.target.value)}
                  className={field}
                />
              </label>
            </div>

            {answers.age === "under-18" && (
              <label className="font-medium">
                Parent or guardian&apos;s email
                <input
                  name="guardianEmail"
                  type="email"
                  required
                  maxLength={200}
                  value={answers.guardianEmail}
                  onChange={(event) => set("guardianEmail")(event.target.value)}
                  className={field}
                  aria-describedby="guardian-note"
                />
                <span
                  id="guardian-note"
                  className="mt-2 block text-base font-normal"
                >
                  We include them from the start. Teen plans never cut calories.
                </span>
              </label>
            )}

            <label className="font-medium">
              {answers.plan === "custom"
                ? "What do you need help with?"
                : "Allergies or foods you avoid (optional)"}
              <textarea
                name="notes"
                rows={4}
                maxLength={2000}
                required={answers.plan === "custom"}
                value={answers.notes}
                onChange={(event) => set("notes")(event.target.value)}
                className={field}
              />
            </label>
          </div>
        )}
      </div>

      <p role="alert" className="mt-8 min-h-7 font-medium text-beet">
        {last && state.status === "error" ? state.message : ""}
      </p>

      <div className="mt-4 flex items-center justify-between gap-6">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => go(step - 1)}
            className="cursor-pointer font-medium underline-offset-6 hover:underline"
          >
            Back
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={pending || (!last && !ready)}
          className={`${buttonClass("cocoa")} disabled:cursor-not-allowed`}
        >
          {last ? (pending ? "Sending" : "Get Started") : "Next"}
        </button>
      </div>
    </form>
  );
}
