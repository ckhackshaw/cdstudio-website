"use client";

import { track } from "@vercel/analytics";
import { AnimatePresence, motion } from "motion/react";
import { FormEvent, useRef, useState, useSyncExternalStore } from "react";
import { buttonStyles } from "@/components/ui/Button";
import PageTitle from "@/components/ui/PageTitle";
import {
  Answers,
  checkAnswers,
  emptyAnswers,
  Errors,
  Question,
  serviceChoices,
  steps,
} from "@/lib/projectForm";
import { sendEnquiry } from "@/lib/sendEnquiry";
import Progress from "./Progress";
import StepFields from "./StepFields";
import ThankYou from "./ThankYou";

type Status = "editing" | "sending" | "failed" | "sent";

const noUpdates = () => () => {};

/** The service in the link, such as /start-a-project?service=websites. */
const useLinkedService = () => {
  const id = useSyncExternalStore(
    noUpdates,
    () => new URLSearchParams(window.location.search).get("service"),
    () => null,
  );
  return serviceChoices.some((choice) => choice.id === id) ? id : null;
};

const slide = {
  enter: (direction: number) => ({ x: direction * 48, opacity: 0 }),
  still: { x: 0, opacity: 1 },
  leave: (direction: number) => ({ x: direction * -48, opacity: 0 }),
};

const newEnquiryId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");

/** The banner's glow gets brighter with every step. */
const glowStrength = [0.3, 0.5, 0.7, 0.9];

const ProjectForm = () => {
  const linkedService = useLinkedService();
  const [saved, setSaved] = useState<Answers>(emptyAnswers);
  const [servicesTouched, setServicesTouched] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [status, setStatus] = useState<Status>("editing");
  const form = useRef<HTMLFormElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const enquiryId = useRef("");

  const answers: Answers =
    linkedService && !servicesTouched
      ? { ...saved, services: [linkedService] }
      : saved;

  const answer = (question: Question, value: string | string[]) => {
    // Different answers make a different enquiry.
    enquiryId.current = "";
    if (question === "services") setServicesTouched(true);
    setSaved((current) => ({ ...current, [question]: value }));
    setErrors((current) => ({ ...current, [question]: undefined }));
  };

  const goTo = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setErrors({});
    setStatus("editing");
    setStep(next);
  };

  /** Moves keyboard and screen reader users to the start of the new step. */
  const focusStep = () => {
    const heading = form.current?.querySelector<HTMLElement>("h2");
    heading?.focus({ preventScroll: true });
    if (form.current && form.current.getBoundingClientRect().top < 0) {
      form.current.scrollIntoView({ block: "start" });
    }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;

    const { questions } = steps[step];
    const found = checkAnswers(answers, questions);
    setErrors(found);
    const firstWrong = questions.find((question) => found[question]);
    if (firstWrong) {
      form.current
        ?.querySelector<HTMLElement>(`[name="${firstWrong}"]`)
        ?.focus();
      return;
    }

    if (step < steps.length - 1) {
      goTo(step + 1);
      return;
    }

    setStatus("sending");
    // Kept for retries, so a slow first try cannot arrive twice.
    enquiryId.current ||= newEnquiryId();
    const sent = await sendEnquiry({
      ...answers,
      id: enquiryId.current,
      trap: trap.current?.value ?? "",
    });
    // Only the services and budget. Never anything personal.
    if (sent) {
      track("Project enquiry sent", {
        services: answers.services.join(", "),
        budget: answers.budget,
      });
    }
    setStatus(sent ? "sent" : "failed");
  };

  if (status === "sent") return <ThankYou />;

  const last = step === steps.length - 1;
  const sendLabel = {
    editing: "Send",
    sending: "Sending",
    failed: "Try again",
  }[status];

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-8 md:pt-40 md:pb-10">
        <div
          aria-hidden
          style={{ opacity: glowStrength[step] }}
          className="glow absolute top-[-13.75rem] left-2.5 size-180 transition-opacity duration-1000 md:top-[-18.75rem] md:right-[-25rem] md:left-auto md:h-225 md:w-275"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-30 bg-linear-to-b from-transparent to-background md:h-40"
        />
        <div className="relative mx-auto max-w-400 px-6 md:px-8">
          <PageTitle text="Start a project" />
          <p className="type-body mt-4 max-w-110 md:mt-6">
            Four short steps. We’ll reply within three working days.
          </p>
        </div>
      </section>

      <form
        ref={form}
        noValidate
        onSubmit={submit}
        className="page-width scroll-mt-6 overflow-x-clip pt-8 pb-24 md:pt-12 md:pb-40"
      >
        <Progress step={step} />

        {/* A trap for bots. People never see it or reach it. */}
        <div aria-hidden className="absolute -left-[9999px]">
          <label htmlFor="leave-empty">Leave this empty</label>
          <input
            ref={trap}
            id="leave-empty"
            name="leave-empty"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="still"
            exit="leave"
            transition={{ duration: 0.25, ease: "easeOut" }}
            onAnimationComplete={(name) => {
              if (name === "still") focusStep();
            }}
            className="mt-10 grid gap-10 md:mt-18 lg:grid-cols-[20.5rem_minmax(0,1fr)] lg:gap-12"
          >
            <div>
              <h2 tabIndex={-1} className="type-card outline-none">
                {steps[step].name}
              </h2>
              <p className="type-body mt-2 md:mt-4">{steps[step].intro}</p>
            </div>
            <div>
              <StepFields
                step={step}
                answers={answers}
                errors={errors}
                onAnswer={answer}
              />
              <div role="alert">
                {status === "failed" && (
                  <p className="type-body mt-6 text-error md:mt-8">
                    Sorry, that didn’t send. Your answers are still here, so
                    please try again.
                  </p>
                )}
              </div>
              <div className="mt-10 flex gap-3 md:mt-12 md:justify-between">
                {step > 0 && (
                  <button
                    type="button"
                    disabled={status === "sending"}
                    onClick={() => goTo(step - 1)}
                    className="type-label cursor-pointer rounded-full bg-foreground/12 px-5.5 py-3 transition-colors hover:bg-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                  >
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  aria-disabled={status === "sending"}
                  className={`${buttonStyles} aria-disabled:opacity-60 max-md:flex-1 md:ml-auto`}
                >
                  {last ? sendLabel : "Next"}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </form>
    </>
  );
};

export default ProjectForm;
