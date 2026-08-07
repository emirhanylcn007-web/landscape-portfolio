"use client"

import { useState, useRef, FormEvent } from "react"
import { motion } from "motion/react"
import { Send, Check, Loader2, AlertCircle } from "lucide-react"
import { projectTypes } from "@/data/contact"

type FormStatus = "idle" | "loading" | "success" | "error"

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function ContactForm() {
  const [fields, setFields] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    subject: "",
    message: "",
  })
  const [status, setStatus] = useState<FormStatus>("idle")
  const [errors, setErrors] = useState<FormErrors>({})
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const submittingRef = useRef(false)
  const honeypotRef = useRef<HTMLInputElement>(null)

  const updateField = (key: keyof typeof fields, value: string) => {
    setFields((s) => ({ ...s, [key]: value }))
    if (errors[key as keyof FormErrors]) {
      setErrors((s) => ({ ...s, [key]: undefined }))
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (submittingRef.current || status === "loading") return
    submittingRef.current = true

    const newErrors: FormErrors = {}
    if (!fields.name.trim()) newErrors.name = "Name is required."
    if (!fields.email.trim()) {
      newErrors.email = "Email is required."
    } else if (!validateEmail(fields.email)) {
      newErrors.email = "Please enter a valid email address."
    }
    if (!fields.subject.trim()) newErrors.subject = "Subject is required."
    if (!fields.message.trim()) newErrors.message = "Message is required."

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      submittingRef.current = false
      return
    }

    setErrors({})
    setStatus("loading")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          subject: fields.subject,
          message: fields.message,
          phone: fields.phone,
          projectType: fields.projectType,
          website: honeypotRef.current?.value ?? "",
        }),
      })

      if (!response.ok) {
        setStatus("error")
      } else {
        setStatus("success")
        setFields({
          name: "",
          email: "",
          phone: "",
          projectType: "",
          subject: "",
          message: "",
        })
      }
    } catch {
      setStatus("error")
    } finally {
      submittingRef.current = false
    }

    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setStatus("idle")
      setErrors({})
    }, 6000)
  }

  const inputClasses =
    "w-full rounded-xl border border-foreground/[0.08] bg-foreground/[0.02] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 outline-none transition-colors duration-300 focus:border-foreground/[0.18] focus:bg-foreground/[0.03] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50"

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block font-mono text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground"
          >
            Name <span className="text-destructive">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={fields.name}
            onChange={(e) => updateField("name", e.target.value)}
            disabled={status === "loading"}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={inputClasses}
            placeholder="Your name"
          />
          {errors.name && (
            <p
              translate="no"
              id="contact-name-error"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block font-mono text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground"
          >
            Email <span className="text-destructive">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={fields.email}
            onChange={(e) => updateField("email", e.target.value)}
            disabled={status === "loading"}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={inputClasses}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p
              translate="no"
              id="contact-email-error"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-2 block font-mono text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground"
        >
          Subject <span className="text-destructive">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          value={fields.subject}
          onChange={(e) => updateField("subject", e.target.value)}
          disabled={status === "loading"}
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          className={inputClasses}
          placeholder="How can I help?"
        />
          {errors.subject && (
            <p
              translate="no"
              id="contact-subject-error"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.subject}
            </p>
          )}
      </div>

      <div>
        <label
          htmlFor="contact-phone"
          className="mb-2 block font-mono text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground"
        >
          Phone <span className="text-muted-foreground/40">(optional)</span>
        </label>
        <input
          id="contact-phone"
          type="tel"
          value={fields.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          disabled={status === "loading"}
          className={inputClasses}
          placeholder="+90 555 123 4567"
        />
      </div>

      <div>
        <label
          htmlFor="contact-project-type"
          className="mb-2 block font-mono text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground"
        >
          Project Type
        </label>
        <select
          id="contact-project-type"
          value={fields.projectType}
          onChange={(e) => updateField("projectType", e.target.value)}
          disabled={status === "loading"}
          className={inputClasses}
        >
          <option value="">Select a project type</option>
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block font-mono text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground"
        >
          Message <span className="text-destructive">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={fields.message}
          onChange={(e) => updateField("message", e.target.value)}
          disabled={status === "loading"}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={inputClasses + " resize-none"}
          placeholder="Tell me about your project..."
        />
        {errors.message && (
          <p
            translate="no"
            id="contact-message-error"
            className="mt-1.5 text-xs text-destructive"
          >
            {errors.message}
          </p>
        )}
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          ref={honeypotRef}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        translate="no"
        disabled={status === "loading"}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground shadow-md shadow-primary/[0.08] transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/[0.12] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Sending&hellip;
          </>
        ) : (
          <>
            Send Message
            <Send className="size-[0.875rem]" />
          </>
        )}
      </button>

      {status === "success" && (
        <motion.div
          translate="no"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
          className="flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/[0.04] p-4"
        >
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/20">
            <Check className="size-3 text-primary" />
          </span>
          <div>
            <p className="text-sm font-medium text-foreground/80">Message sent</p>
            <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">
              Thanks for reaching out. I&rsquo;ll get back to you as soon as
              possible.
            </p>
          </div>
        </motion.div>
      )}

      {status === "error" && (
        <motion.div
          translate="no"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-destructive/20 bg-destructive/[0.04] p-4"
        >
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-destructive/20">
            <AlertCircle className="size-3 text-destructive" />
          </span>
          <div>
            <p className="text-sm font-medium text-foreground/80">Message not sent</p>
            <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">
              There was a problem delivering your message. Please try again, or
              reach out directly via email.
            </p>
          </div>
        </motion.div>
      )}
    </form>
  )
}