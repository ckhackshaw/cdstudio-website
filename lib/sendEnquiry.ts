import type { Enquiry } from "./projectForm";

const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
const TIMEOUT = 15_000;

/** Posts the form to the contact Worker. True only when the email was sent. */
export const sendEnquiry = async (enquiry: Enquiry): Promise<boolean> => {
  if (!endpoint) return false;
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
      signal: AbortSignal.timeout(TIMEOUT),
    });
    return response.ok;
  } catch {
    // Offline, blocked or too slow. The form keeps the answers for a retry.
    return false;
  }
};
