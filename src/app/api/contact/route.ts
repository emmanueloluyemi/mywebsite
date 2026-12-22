import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const rateMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function isValidOptionalUrl(value: string): boolean {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip")?.trim() ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many enquiries sent recently. Please wait a few minutes or email oluyemiemmanuel21@gmail.com directly.",
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const honeypot = cleanText((body as Record<string, unknown>).company_website, 100);
    if (honeypot) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected." },
        { status: 400 }
      );
    }

    const startedAt = Number((body as Record<string, unknown>).startedAt);
    if (Number.isFinite(startedAt) && Date.now() - startedAt < 1800) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment before submitting your message." },
        { status: 400 }
      );
    }

    const fullName = cleanText((body as Record<string, unknown>).fullName, 120);
    const businessName = cleanText((body as Record<string, unknown>).businessName, 160);
    const email = cleanText((body as Record<string, unknown>).email, 200);
    const link = cleanText((body as Record<string, unknown>).link, 300);
    const helpTopic = cleanText((body as Record<string, unknown>).helpTopic, 160);
    const contactPreference = cleanText(
      (body as Record<string, unknown>).contactPreference,
      120
    );
    const message = cleanText((body as Record<string, unknown>).message, 4000);

    if (fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (businessName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your business name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!isValidOptionalUrl(link)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid http or https link, or leave the field blank." },
        { status: 400 }
      );
    }

    if (!helpTopic) {
      return NextResponse.json(
        { ok: false, error: "Please select what you need help with." },
        { status: 400 }
      );
    }

    if (message.length < 15) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please share at least 15 characters about your business or challenge.",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("[Contact API] RESEND_API_KEY is not configured.");
      return NextResponse.json(
        {
          ok: false,
          error:
            "The email delivery service is not configured yet. Please email oluyemiemmanuel21@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || "oluyemiemmanuel21@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "DIGIT STUDIO <onboarding@resend.dev>";

    const textContent = [
      `Full name: ${fullName}`,
      `Business name: ${businessName}`,
      `Email address: ${email}`,
      link ? `Website or social link: ${link}` : "Website or social link: Not provided",
      `Help topic: ${helpTopic}`,
      `Preferred contact method: ${contactPreference || "Email reply"}`,
      "",
      "Business or challenge:",
      message,
    ].join("\n");

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[DIGIT STUDIO] Enquiry from ${fullName} (${businessName})`,
      text: textContent,
    });

    if (error || !data?.id) {
      console.error("[Contact API] Resend rejected email:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "The email service could not accept your message right now. Please email oluyemiemmanuel21@gmail.com directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, id: data.id }, { status: 200 });
  } catch (err) {
    console.error("[Contact API Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to send your message right now. Please email oluyemiemmanuel21@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
