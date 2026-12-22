"use client";

import { useForm, ValidationError } from "@formspree/react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

const HELP_OPTIONS = [
  "Not sure yet, I would like advice",
  "Website design or redesign",
  "Search visibility or Google Business Profile",
  "Branding and graphic design",
  "AI video and creative production",
  "Digital marketing and social media",
  "Online reputation and reviews",
];

const CONTACT_PREFERENCES = [
  "Email reply",
  "Upwork message",
  "Either email or a scheduled call after reviewing",
];

export default function ContactForm() {
  const [state, handleSubmit] = useForm("mbgypljz");
  const formErrors = state.errors?.getFormErrors() ?? [];

  if (state.succeeded) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-start gap-3 rounded-lg border border-navy/25 bg-paper p-6 text-sm leading-relaxed text-navy"
      >
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange" aria-hidden="true" />
        <div>
          <p className="font-semibold text-navy">Thank you. Your message has been sent.</p>
          <p className="mt-1.5 text-navy/80">
            I will review what you shared and reply by your preferred contact method.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-sm font-medium text-navy">
          Full name <span className="text-orange">*</span>
          <input
            className="editorial-field font-normal"
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            placeholder="Your full name"
          />
          <ValidationError
            prefix="Full name"
            field="fullName"
            errors={state.errors}
            className="mt-1.5 block text-xs text-orange"
          />
        </label>

        <label className="block text-sm font-medium text-navy">
          Business name <span className="text-orange">*</span>
          <input
            className="editorial-field font-normal"
            id="businessName"
            name="businessName"
            type="text"
            autoComplete="organization"
            required
            minLength={2}
            maxLength={160}
            placeholder="Your business or organisation"
          />
          <ValidationError
            prefix="Business name"
            field="businessName"
            errors={state.errors}
            className="mt-1.5 block text-xs text-orange"
          />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-sm font-medium text-navy">
          Email address <span className="text-orange">*</span>
          <input
            className="editorial-field font-normal"
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            placeholder="name@company.com"
          />
          <ValidationError
            prefix="Email"
            field="email"
            errors={state.errors}
            className="mt-1.5 block text-xs text-orange"
          />
        </label>

        <label className="block text-sm font-medium text-navy">
          Website or social media link{" "}
          <span className="font-normal text-muted">(optional)</span>
          <input
            className="editorial-field font-normal"
            id="link"
            name="link"
            type="url"
            maxLength={300}
            placeholder="https://example.com"
          />
          <ValidationError
            prefix="Website or social link"
            field="link"
            errors={state.errors}
            className="mt-1.5 block text-xs text-orange"
          />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-sm font-medium text-navy">
          What do you need help with? <span className="text-orange">*</span>
          <select
            className="editorial-field font-normal"
            id="helpTopic"
            name="helpTopic"
            required
            defaultValue={HELP_OPTIONS[0]}
          >
            {HELP_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium text-navy">
          Preferred way to be contacted <span className="text-orange">*</span>
          <select
            className="editorial-field font-normal"
            id="contactPreference"
            name="contactPreference"
            required
            defaultValue={CONTACT_PREFERENCES[0]}
          >
            {CONTACT_PREFERENCES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-sm font-medium text-navy">
        Describe your business or challenge <span className="text-orange">*</span>
        <textarea
          className="editorial-field font-normal"
          id="message"
          name="message"
          rows={6}
          required
          minLength={15}
          maxLength={4000}
          placeholder="Tell me a little about your business, what you are trying to achieve or what you think could be improved."
        />
        <ValidationError
          prefix="Message"
          field="message"
          errors={state.errors}
          className="mt-1.5 block text-xs text-orange"
        />
      </label>

      {/* Formspree standard honeypot field */}
      <input
        type="text"
        name="_gotcha"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={state.submitting}
          className="pill-btn pill-btn-primary-light disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state.submitting ? "Sending message..." : "Send message"}
          {!state.submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>
        <p className="text-xs text-muted">
          No pressure or automated sales sequence. Please never include passwords.
        </p>
      </div>

      {formErrors.length > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 rounded-lg border border-orange bg-paper p-4 text-sm leading-relaxed text-navy"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
          <span>
            {formErrors[0]?.message ||
              "Your message could not be sent right now. Please email oluyemiemmanuel21@gmail.com directly."}
          </span>
        </div>
      )}
    </form>
  );
}
