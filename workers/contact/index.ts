/**
 * Receives the Start a Project form and emails it with Resend. It runs on
 * Cloudflare, so the website itself stays static and holds no secrets.
 * See README.md in this folder for setup.
 */
import {
  Answers,
  checkAnswers,
  emptyAnswers,
  Enquiry,
  Question,
  serviceChoices,
} from "../../lib/projectForm";

interface Env {
  /** Secrets, set with `wrangler secret put`. Never commit them. */
  RESEND_API_KEY: string;
  ENQUIRY_TO: string;
  ENQUIRY_FROM: string;
  /** Comma separated. Only these sites may use the form. */
  ALLOWED_ORIGINS: string;
  RATE_LIMITER: {
    limit: (options: { key: string }) => Promise<{ success: boolean }>;
  };
}

const MAX_BODY = 20_000;

const questions: Record<Question, string> = {
  name: "Name",
  email: "Email",
  company: "Company",
  website: "Website",
  services: "Services",
  goals: "What they want to achieve",
  budget: "Budget",
  start: "When they want to start",
  deadline: "Deadline",
  details: "About the project",
  references: "Sites they like",
  source: "How they heard about us",
};

/** Returns null unless every field is the type we expect. */
const readEnquiry = (body: string): Enquiry | null => {
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }
  if (typeof data !== "object" || data === null) return null;

  const { services } = data;
  if (
    !Array.isArray(services) ||
    !services.every((service) => typeof service === "string")
  ) {
    return null;
  }

  const text: Record<string, string> = {};
  for (const key of ["id", "trap", ...Object.keys(emptyAnswers)]) {
    if (key === "services") continue;
    const value = data[key];
    if (typeof value !== "string") return null;
    text[key] = value.trim();
  }
  return { ...(text as unknown as Enquiry), services };
};

/** Line breaks in a subject could be used to add extra email headers. */
const oneLine = (value: string) => value.replace(/\s+/g, " ");

const writeEmail = (answers: Answers) =>
  (Object.keys(questions) as Question[])
    .map((question) => {
      const answer =
        question === "services"
          ? serviceChoices
              .filter(({ id }) => answers.services.includes(id))
              .map(({ name }) => name)
              .join(", ")
          : answers[question];
      return `${questions[question]}\n${answer || "Not given"}`;
    })
    .join("\n\n");

const handle = async (request: Request, env: Env): Promise<number> => {
  if (request.method !== "POST") return 405;

  const visitor = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const { success } = await env.RATE_LIMITER.limit({ key: visitor });
  if (!success) return 429;

  const body = await request.text();
  if (body.length > MAX_BODY) return 413;

  const enquiry = readEnquiry(body);
  if (!enquiry || !/^[\w-]{8,64}$/.test(enquiry.id)) return 400;
  // Looks like success, so a bot has no reason to try again.
  if (enquiry.trap) return 200;
  if (Object.keys(checkAnswers(enquiry)).length > 0) return 400;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `enquiry-${enquiry.id}`,
    },
    body: JSON.stringify({
      from: env.ENQUIRY_FROM,
      to: [env.ENQUIRY_TO],
      reply_to: enquiry.email,
      subject: oneLine(`New project: ${enquiry.company}, ${enquiry.name}`),
      text: writeEmail(enquiry),
    }),
  });

  if (!response.ok) {
    // The status only. Never log what someone wrote in the form.
    console.error(`Resend refused the email: ${response.status}`);
    return 502;
  }
  return 200;
};

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin") ?? "";
    const allowed = env.ALLOWED_ORIGINS.split(",").map((item) => item.trim());
    if (!origin || !allowed.includes(origin)) {
      return new Response(null, { status: 403 });
    }

    const headers = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST",
      "Access-Control-Allow-Headers": "Content-Type",
      Vary: "Origin",
    };
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    try {
      const status = await handle(request, env);
      return Response.json({ sent: status === 200 }, { status, headers });
    } catch {
      console.error("The enquiry could not be sent");
      return Response.json({ sent: false }, { status: 500, headers });
    }
  },
};

export default worker;
