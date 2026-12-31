"use client";

import { track } from "@vercel/analytics";
import { AnimatePresence, motion } from "motion/react";
import { FormEvent, useRef, useState, useSyncExternalStore } from "react";
import { buttonStyles } from "@/components/ui/Button";
import PageTitle from "@/components/ui/PageTitle";
import Reveal from "@/components/ui/Reveal";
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
import { useCalmMotion } from "@/lib/useCalmMotion";
import Arrive, { ArrivalContext, stepVariants } from "./Arrive";
import Progress from "./Progress";
import SlideOpen from "./SlideOpen";
import StepFields from "./StepFields";
import StepLight from "./StepLight";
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

const newEnquiryId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");

const ProjectForm = () => {
  const linkedService = useLinkedService();
  const [saved, setSaved] = useState<Answers>(emptyAnswers);
  const [servicesTouched, setServicesTouched] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [step, setStep] = useState(0);
  const [arrival, setArrival] = useState({ direction: 1, opening: true });
  const [lit, setLit] = useState(false);
  const ready = useCalmMotion() || lit;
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
    setArrival({ direction: next > step ? 1 : -1, opening: false });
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
    if (status === "sending" || status === "sent") return;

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

  const sent = status === "sent";
  const last = step === steps.length - 1;
  const sendLabel = {
    editing: "Send",
    sending: "Sending",
    failed: "Try again",
    sent: "Sent",
  }[status];

  return (
    <div className="relative">
      <StepLight step={step} sent={sent} />
      <AnimatePresence mode="wait">
        {sent ? (
          <div key="sent" className="relative">
            <ThankYou />
          </div>
        ) : (
          <motion.div
            key="form"
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            className="relative"
          >
            <section className="mx-auto max-w-400 px-6 pt-32 pb-8 md:px-8 md:pt-40 md:pb-10">
              <PageTitle text="Start a project" onLit={() => setLit(true)} />
              <Reveal from="left" ready={lit}>
                <p className="type-body mt-4 max-w-110 md:mt-6">
                  Four short steps. We’ll reply within three working days.
                </p>
              </Reveal>
            </section>

            <form
              ref={form}
              noValidate
              onSubmit={submit}
              className="mx-auto max-w-400 scroll-mt-6 overflow-x-clip px-6 pt-8 pb-24 md:px-8 md:pt-12 md:pb-40"
            >
              <Progress
                step={step}
                ready={ready}
                onChoose={status === "sending" ? undefined : goTo}
              />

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

              <ArrivalContext value={arrival}>
                <AnimatePresence mode="wait" custom={arrival}>
                  <motion.div
                    key={step}
                    custom={arrival}
                    variants={stepVariants}
                    initial="start"
                    animate={ready ? "still" : "start"}
                    exit="leave"
                    onAnimationStart={(name) => {
                      if (name === "still" && !arrival.opening) focusStep();
                    }}
                    // The fields start level with the second name above.
                    className="mt-10 grid gap-10 md:mt-18 lg:grid-cols-[25%_minmax(0,44rem)] lg:gap-0"
                  >
                    <div className="lg:pr-8">
                      <Arrive>
                        <h2 tabIndex={-1} className="type-card outline-none">
                          {steps[step].name}
                        </h2>
                      </Arrive>
                      <Arrive>
                        <p className="type-body mt-2 md:mt-4">
                          {steps[step].intro}
                        </p>
                      </Arrive>
                    </div>
                    <div>
                      <StepFields
                        step={step}
                        answers={answers}
                        errors={errors}
                        onAnswer={answer}
                      />
                      <div role="alert">
                        <SlideOpen>
                          {status === "failed" && (
                            <p className="type-body pt-6 text-error md:pt-8">
                              Sorry, that didn’t send. Your answers are still
                              here, so please try again.
                            </p>
                          )}
                        </SlideOpen>
                      </div>
                      <Arrive className="mt-10 flex gap-3 md:mt-12 md:justify-between">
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
                      </Arrive>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </ArrivalContext>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectForm;
