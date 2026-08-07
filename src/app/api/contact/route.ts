import { NextRequest } from "next/server"
import { Resend } from "resend"
import { isRateLimited } from "@/lib/rate-limit"
import { saveMessage } from "@/lib/stores/messages-store"

const RECIPIENT_EMAIL = "emirhan.ylcn007@gmail.com"

const MAX_LENGTH = {
  name: 100,
  email: 254,
  subject: 200,
  message: 5000,
  phone: 40,
  projectType: 120,
} as const

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_SECONDS = 60

function clean(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n?/g, "\n")
    .trim()
}

export async function POST(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for")
  const clientIp = forwarded ? forwarded.split(",")[0].trim() : "unknown"
  if (
    await isRateLimited("contact", clientIp, {
      limit: RATE_LIMIT_MAX,
      windowSeconds: RATE_LIMIT_WINDOW_SECONDS,
    })
  ) {
    return Response.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    )
  }

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 })
  }

  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return Response.json({ error: "Invalid request body." }, { status: 400 })
  }

  const body = raw as Record<string, unknown>

  // Honeypot: bots tend to fill hidden fields. Silently accept so bots are not
  // trained to recognize the trap, but never deliver.
  const honeypot = typeof body.website === "string" ? body.website.trim() : ""
  if (honeypot !== "") {
    return Response.json({ ok: true })
  }

  const name = clean(typeof body.name === "string" ? body.name : "")
  const email = clean(typeof body.email === "string" ? body.email : "")
  const subject = clean(typeof body.subject === "string" ? body.subject : "")
  const message = clean(typeof body.message === "string" ? body.message : "")
  const phone = clean(typeof body.phone === "string" ? body.phone : "")
  const projectType = clean(
    typeof body.projectType === "string" ? body.projectType : ""
  )

  const fieldErrors: Record<string, string> = {}
  if (!name) fieldErrors.name = "Name is required."
  else if (name.length > MAX_LENGTH.name) fieldErrors.name = "Name is too long."
  if (!email) fieldErrors.email = "Email is required."
  else if (email.length > MAX_LENGTH.email) fieldErrors.email = "Email is too long."
  else if (!EMAIL_PATTERN.test(email))
    fieldErrors.email = "A valid email address is required."
  if (!subject) fieldErrors.subject = "Subject is required."
  else if (subject.length > MAX_LENGTH.subject)
    fieldErrors.subject = "Subject is too long."
  if (!message) fieldErrors.message = "Message is required."
  else if (message.length > MAX_LENGTH.message)
    fieldErrors.message = "Message is too long."

  if (Object.keys(fieldErrors).length > 0) {
    return Response.json(
      { error: "Validation failed.", fields: fieldErrors },
      { status: 400 }
    )
  }

  // Best-effort persistence for the admin panel. Storage failures are logged
  // and must never block the existing Resend email delivery path.
  try {
    await saveMessage({ name, email, subject, message, phone, projectType })
  } catch (persistError) {
    console.error("Contact message could not be persisted", persistError)
  }

  const apiKey = process.env.RESEND_API_KEY
  const fromEmail = process.env.CONTACT_FROM_EMAIL

  if (!apiKey || !fromEmail) {
    return Response.json(
      { error: "Email delivery is not configured on the server." },
      { status: 500 }
    )
  }

  const resend = new Resend(apiKey)

  const bodyLines = [`Name: ${name}`, `Email: ${email}`]
  if (phone) bodyLines.push(`Phone: ${phone}`)
  if (projectType) bodyLines.push(`Project Type: ${projectType}`)
  bodyLines.push("", message)

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: RECIPIENT_EMAIL,
    replyTo: email,
    subject: `Portfolio inquiry — ${subject}`,
    text: bodyLines.join("\n"),
  })

  if (error) {
    console.error("Contact email delivery failed", error.name)
    return Response.json(
      { error: "The message could not be delivered. Please try again." },
      { status: 502 }
    )
  }

  return Response.json({ ok: true })
}
