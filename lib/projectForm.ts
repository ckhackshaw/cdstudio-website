/*
 * The Start a Project questions and their rules. The page and the Worker that
 * sends the email both use this file, so they always agree. Keep it free of
 * "@/" imports, because the Worker is built without that shortcut.
 */
import { services as mainServices } from "./services";

export interface Answers {
  name: string;
  email: string;
  company: string;
  website: string;
  services: string[];
  goals: string;
  budget: string;
  start: string;
  deadline: string;
  details: string;
  references: string;
  source: string;
}

export type Question = keyof Answers;
export type Errors = Partial<Record<Question, string>>;

/** What the page sends to the Worker. */
export interface Enquiry extends Answers {
  /** Stops a retry from sending the same enquiry twice. */
  id: string;
  /** Hidden from people. Only bots fill it in. */
  trap: string;
}

export const emptyAnswers: Answers = {
  name: "",
  email: "",
  company: "",
  website: "",
  services: [],
  goals: "",
  budget: "",
  start: "",
  deadline: "",
  details: "",
  references: "",
  source: "",
};

export const serviceChoices = [
  ...mainServices.map(({ id, name }) => ({ id, name })),
  { id: "other-services", name: "Other services" },
  { id: "not-sure", name: "Not sure yet" },
];

export const budgets = [
  "£1,000 to £2,500",
  "£2,500 to £5,000",
  "£5,000 to £10,000",
  "£10,000 or more",
  "Not sure yet",
];

// PLACEHOLDER CHOICES: the design shows one option for each of these two
// questions. The rest are stand-ins.
export const startTimes = [
  "As soon as possible",
  "In the next month",
  "In the next three months",
  "Later than that",
  "Not sure yet",
];

export const sources = [
  "A recommendation",
  "A search engine",
  "Social media",
  "I’ve seen your work",
  "Somewhere else",
];

export const steps: { name: string; intro: string; questions: Question[] }[] = [
  {
    name: "About you",
    intro: "So we know who we’re talking to.",
    questions: ["name", "email", "company", "website"],
  },
  {
    name: "What you need",
    intro: "Pick as many as you like.",
    questions: ["services", "goals"],
  },
  {
    name: "Budget and timing",
    intro: "A rough idea is fine.",
    questions: ["budget", "start", "deadline"],
  },
  {
    name: "Your project",
    intro: "The last step.",
    questions: ["details", "references", "source"],
  },
];

export const SHORT_LIMIT = 200;
export const LONG_LIMIT = 5000;
const longQuestions: Question[] = ["goals", "details"];
const optionalQuestions: Question[] = ["website", "deadline", "references"];

const missing: Errors = {
  name: "Enter your name",
  email: "Enter your email address",
  company: "Enter your company name",
  services: "Choose at least one. “Not sure yet” is fine",
  goals: "Tell us what you want to achieve",
  budget: "Choose a budget. “Not sure yet” is fine",
  start: "Choose when you want to start",
  details: "Tell us a little about your project",
  source: "Choose how you heard about us",
};

const choices: Partial<Record<Question, string[]>> = {
  budget: budgets,
  start: startTimes,
  source: sources,
};

const checkQuestion = (
  question: Question,
  answers: Answers,
): string | undefined => {
  if (question === "services") {
    const known = answers.services.every((id) =>
      serviceChoices.some((choice) => choice.id === id),
    );
    return answers.services.length > 0 && known ? undefined : missing.services;
  }

  const value = answers[question].trim();
  if (!value) {
    return optionalQuestions.includes(question) ? undefined : missing[question];
  }
  if (question === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Enter your full email address, like name@example.com";
  }
  if (choices[question] && !choices[question].includes(value)) {
    return missing[question];
  }
  const limit = longQuestions.includes(question) ? LONG_LIMIT : SHORT_LIMIT;
  return value.length > limit
    ? `Keep this under ${limit.toLocaleString("en-GB")} characters`
    : undefined;
};

export const checkAnswers = (
  answers: Answers,
  questions = Object.keys(emptyAnswers) as Question[],
): Errors => {
  const errors: Errors = {};
  for (const question of questions) {
    const error = checkQuestion(question, answers);
    if (error) errors[question] = error;
  }
  return errors;
};
