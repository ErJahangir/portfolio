import { HomeData } from "@/app/Component/Data";

// Resend's shared test sender only delivers to the address the Resend account
// was created with. Verify a domain in Resend to use your own sender.
const FROM = "Portfolio <onboarding@resend.dev>";

const reply = (status, error) =>
  Response.json(error ? { error } : { ok: true }, { status });

const clean = (value, max) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return reply(400, "Invalid request");
  }

  // Hidden field that people never see; bots tend to fill it in.
  if (body?.company) return reply(200);

  const name = clean(body?.name, 100);
  const email = clean(body?.email, 200);
  const subject = clean(body?.subject, 150);
  const message = clean(body?.message, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply(400, "Name, a valid email and a message are required");
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return reply(503, "Sending is not available");
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [HomeData.email],
        reply_to: email,
        subject: subject || `Portfolio enquiry from ${name}`,
        text: `${message}\n\nFrom: ${name} (${email})`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.error("Contact form: Resend", res.status, await res.text());
      return reply(502, "Could not send the message");
    }
  } catch (error) {
    console.error("Contact form: request to Resend failed", error);
    return reply(502, "Could not send the message");
  }

  return reply(200);
}
