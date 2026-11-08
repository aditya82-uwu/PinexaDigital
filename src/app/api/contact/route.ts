import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactBody {
  name?: string;
  email?: string;
  message?: string;
  company?: string;
  service?: string;
  budget?: string;
  industry?: string;
  /** Page the visitor was on immediately before landing on /contact (document.referrer). */
  cameFrom?: string;
}

const MAX_LEN = { name: 100, email: 254, company: 200, service: 50, budget: 50, industry: 60, cameFrom: 500, message: 5000 } as const;

/** Best-effort per-IP limit. In-memory, so it resets per serverless instance; it blunts casual spam, not a determined botnet. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (now - times[times.length - 1] >= WINDOW_MS) hits.delete(key);
  }
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let body: ContactBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { name, email, message, service, company, budget, industry, cameFrom } = body;

  if (!name?.trim() || !email?.trim() || !message?.trim() || !service?.trim()) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 422 });
  }

  for (const [key, max] of Object.entries(MAX_LEN)) {
    const value = (body as Record<string, unknown>)[key];
    if (value !== undefined && (typeof value !== "string" || value.length > max)) {
      return NextResponse.json({ error: `Invalid ${key}` }, { status: 422 });
    }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 422 });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("[contact] RESEND_API_KEY is not configured");
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "PinexaDigital Contact <contact@pinexadigital.com>",
      to: "sales@pinexadigital.com",
      replyTo: email,
      subject: `New inquiry from ${name.replace(/[\r\n]+/g, " ")}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        company ? `Company: ${company}` : null,
        `Service: ${service}`,
        budget ? `Budget: ${budget}` : null,
        industry ? `Industry: ${industry}` : null,
        cameFrom ? `Came from: ${cameFrom}` : null,
        ``,
        `Message:`,
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      console.error("[contact] email send failed", error);
      return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
    }
  } catch (err) {
    console.error("[contact] email send failed", err);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
