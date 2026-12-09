import { useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  ChevronDown,
  Loader2,
  Send,
  ShieldCheck,
  UserRound,
  Building2,
  Mail,
  Phone,
} from "lucide-react";
import { toast, Toaster } from "sonner";
import { APEX_BUSINESSES } from "../data/businesses";

/* =========================================================
   GOOGLE APPS SCRIPT CONFIGURATION
========================================================= */

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwldKST3nW7ilInlIs5YlO__avawIsLqTnwqetT_snnz50h8-HLychp_YB30eOWi1uG3w/exec";

/* =========================================================
   TYPES
========================================================= */

interface EnquiryForm {
  name: string;
  company: string;
  email: string;
  phone: string;
  division: string;
  message: string;
}

type FormErrors = Partial<Record<keyof EnquiryForm, string>>;

interface ApiResponse {
  success: boolean;
  message?: string;
  enquiryId?: string;
  submittedAt?: string;
  errors?: FormErrors;
}

const initialForm: EnquiryForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  division: "",
  message: "",
};

const divisionOptions = [
  "General Enquiry",
  ...APEX_BUSINESSES.map((business) => business.name),
];

/* =========================================================
   STYLES
========================================================= */

const labelClass =
  "mb-2 block text-[13px] font-semibold text-[var(--apex-text-primary)]";

const fieldClass =
  "block min-h-[48px] w-full min-w-0 rounded-lg border border-[var(--apex-border)] bg-[var(--apex-bg)] px-4 py-3 text-base leading-relaxed text-[var(--apex-text-primary)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[var(--apex-text-secondary)] placeholder:opacity-60 hover:border-[#F28C28]/40 focus:border-[#F28C28] focus:ring-2 focus:ring-[#F28C28]/10 disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm";

const iconClass =
  "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--apex-text-secondary)]";

/* =========================================================
   VALIDATION
========================================================= */

function validateForm(form: EnquiryForm): FormErrors {
  const errors: FormErrors = {};

  const name = form.name.trim();
  const company = form.company.trim();
  const email = form.email.trim();
  const phone = form.phone.trim().replace(/\s/g, "");
  const message = form.message.trim();

  if (!name) {
    errors.name = "Full name is required.";
  } else if (
    name.length < 2 ||
    name.length > 100 ||
    !/^[\p{L}\p{M}][\p{L}\p{M}\s.'’\-]*$/u.test(name)
  ) {
    errors.name = "Please enter a valid full name.";
  }

  if (company && (company.length > 160 || !/\p{L}/u.test(company))) {
    errors.company = "Please enter a valid company name.";
  }

  if (!email) {
    errors.email = "Email address is required.";
  } else if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
  ) {
    errors.email = "Please enter a valid email address.";
  }

  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!/^(?:[6-9]\d{9}|\+91[6-9]\d{9}|\+[1-9]\d{7,14})$/.test(phone)) {
    errors.phone =
      "Enter a valid Indian mobile number or international number with country code.";
  }

  if (!form.division || !divisionOptions.includes(form.division)) {
    errors.division = "Please select a business division.";
  }

  if (!message) {
    errors.message = "Please enter your requirements.";
  } else if (
    message.length < 10 ||
    message.length > 1500 ||
    !/\p{L}/u.test(message)
  ) {
    errors.message =
      "Please describe your requirements using 10–1500 characters.";
  }

  return errors;
}

/* =========================================================
   REUSABLE FORM COMPONENTS
========================================================= */

function RequiredMark() {
  return (
    <span className="ml-1 text-[#F28C28]" aria-hidden="true">
      *
    </span>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 text-xs font-medium leading-relaxed text-red-500"
    >
      {message}
    </p>
  );
}

/* =========================================================
   MAIN BUSINESS ENQUIRY FORM
========================================================= */

export function BusinessEnquiryForm() {
  const [form, setForm] = useState<EnquiryForm>(initialForm);

  const [errors, setErrors] = useState<FormErrors>({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [website, setWebsite] = useState("");

  const formRef = useRef<HTMLFormElement>(null);

  const submittingRef = useRef(false);

  const requestIdRef = useRef<string | null>(null);

  const inputClass = (key: keyof EnquiryForm) =>
    `${fieldClass} ${
      errors[key] ? "!border-red-500 focus:!ring-red-500/10" : ""
    }`;

  function update(key: keyof EnquiryForm, value: string) {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [key]: undefined,
    }));

    // A changed enquiry is treated as a new request.
    requestIdRef.current = null;
  }

  function focusFirstError(validationErrors: FormErrors) {
    const firstError = Object.keys(validationErrors)[0];

    if (!firstError) return;

    requestAnimationFrame(() => {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstError}"]`)
        ?.focus();
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submittingRef.current) return;

    const validationErrors = validateForm(form);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error("Please check your details", {
        description: "Correct the highlighted fields before submitting.",
      });

      focusFirstError(validationErrors);
      return;
    }

    if (
      !GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/macros/s/") ||
      !GOOGLE_SCRIPT_URL.endsWith("/exec")
    ) {
      toast.error("Submission is unavailable", {
        description: "The enquiry service has not been configured.",
      });

      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    const toastId = toast.loading("Submitting your enquiry...", {
      description: "Please wait a moment.",
    });

    const controller = new AbortController();

    const timeout = window.setTimeout(() => {
      controller.abort();
    }, 30000);

    try {
      if (!requestIdRef.current) {
        requestIdRef.current = crypto.randomUUID();
      }

      const payload = {
        name: form.name.trim(),
        company: form.company.trim(),
        email: form.email.trim(),
        phone: form.phone.trim().replace(/\s/g, ""),
        division: form.division,
        message: form.message.trim(),
        website,
        requestId: requestIdRef.current,
      };

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
        redirect: "follow",
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Unable to connect to the enquiry service.");
      }

      const result: ApiResponse = await response.json();

      if (!result.success) {
        if (result.errors) {
          setErrors(result.errors);
          focusFirstError(result.errors);
        }

        throw new Error(result.message || "Unable to submit your enquiry.");
      }

      // Reset only after confirmed backend success.
      setForm({ ...initialForm });
      setErrors({});
      setWebsite("");
      requestIdRef.current = null;

      toast.success("Enquiry submitted successfully!", {
        id: toastId,
        description: result.enquiryId
          ? `Thank you for contacting Apex Group. Reference: ${result.enquiryId}`
          : "Thank you for contacting Apex Group. Our team will get in touch with you.",
        duration: 6500,
      });
    } catch (error) {
      const message =
        error instanceof Error && error.name === "AbortError"
          ? "We could not confirm your submission. Please retry without changing your details."
          : error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.";

      toast.error("Unable to submit enquiry", {
        id: toastId,
        description: message,
        duration: 6000,
      });
    } finally {
      window.clearTimeout(timeout);
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Toaster
        position="top-right"
        richColors
        closeButton
        duration={5000}
        theme="system"
        offset={20}
        mobileOffset={12}
      />

      <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--apex-border)] bg-[var(--apex-surface)] shadow-sm">
        {/* Form header */}
        <div className="relative overflow-hidden border-b border-[var(--apex-border)] px-5 py-6 sm:px-8 sm:py-8">
          <Send
            size={130}
            strokeWidth={0.6}
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 -top-6 rotate-12 text-[#F28C28] opacity-[0.07]"
          />

          <div className="relative flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F28C28]/20 bg-[#F28C28]/10 text-[#F28C28] sm:h-14 sm:w-14">
              <Send size={24} strokeWidth={1.6} />
            </div>

            <div className="min-w-0">
              <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#F28C28]">
                Connect with us
              </span>

              <h2 className="mt-1 font-display text-2xl font-bold leading-tight sm:text-3xl">
                Business Enquiry
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-[var(--apex-text-secondary)]">
                Tell us how we can assist your business.
              </p>
            </div>
          </div>
        </div>

        {/* Form body */}
        <form
          ref={formRef}
          onSubmit={submit}
          noValidate
          aria-busy={isSubmitting}
          className="space-y-5 p-5 sm:space-y-6 sm:p-8"
        >
          <p className="text-xs text-[var(--apex-text-secondary)]">
            Fields marked with{" "}
            <span className="font-semibold text-[#F28C28]">*</span> are
            required.
          </p>

          {/* Honeypot */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
          >
            <label htmlFor="contact-website">Leave this field empty</label>

            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          <div className="grid min-w-0 gap-5 sm:grid-cols-2">
            {/* Full name */}
            <div className="min-w-0">
              <label htmlFor="contact-name" className={labelClass}>
                Full Name
                <RequiredMark />
              </label>

              <div className="relative">
                <UserRound size={17} className={iconClass} aria-hidden="true" />

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  disabled={isSubmitting}
                  value={form.name}
                  onChange={(event) =>
                    update(
                      "name",
                      event.target.value.replace(/[^\p{L}\p{M}\s.'’\-]/gu, ""),
                    )
                  }
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={`${inputClass("name")} pl-10`}
                  placeholder="Enter your full name"
                />
              </div>

              <FieldError id="name-error" message={errors.name} />
            </div>

            {/* Company */}
            <div className="min-w-0">
              <label htmlFor="contact-company" className={labelClass}>
                Company / Organisation
              </label>

              <div className="relative">
                <Building2 size={17} className={iconClass} aria-hidden="true" />

                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  maxLength={160}
                  disabled={isSubmitting}
                  value={form.company}
                  onChange={(event) => update("company", event.target.value)}
                  aria-invalid={Boolean(errors.company)}
                  aria-describedby={
                    errors.company ? "company-error" : undefined
                  }
                  className={`${inputClass("company")} pl-10`}
                  placeholder="Your company name"
                />
              </div>

              <FieldError id="company-error" message={errors.company} />
            </div>

            {/* Email */}
            <div className="min-w-0">
              <label htmlFor="contact-email" className={labelClass}>
                Email Address
                <RequiredMark />
              </label>

              <div className="relative">
                <Mail size={17} className={iconClass} aria-hidden="true" />

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  maxLength={254}
                  disabled={isSubmitting}
                  value={form.email}
                  onChange={(event) =>
                    update("email", event.target.value.replace(/\s/g, ""))
                  }
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`${inputClass("email")} pl-10`}
                  placeholder="name@company.com"
                />
              </div>

              <FieldError id="email-error" message={errors.email} />
            </div>

            {/* Phone number */}
            <div className="min-w-0">
              <label htmlFor="contact-phone" className={labelClass}>
                Phone Number
                <RequiredMark />
              </label>

              <div className="relative">
                <Phone size={17} className={iconClass} aria-hidden="true" />

                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  maxLength={20}
                  disabled={isSubmitting}
                  value={form.phone}
                  onChange={(event) => {
                    const value = event.target.value;

                    // Reject letters, negatives and decimals.
                    if (/^\+?[\d\s]*$/.test(value)) {
                      update("phone", value);
                    }
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={`${inputClass("phone")} pl-10`}
                  placeholder="+91 98765 43210"
                />
              </div>

              <FieldError id="phone-error" message={errors.phone} />
            </div>
          </div>

          {/* Business division */}
          <div className="min-w-0">
            <label htmlFor="contact-division" className={labelClass}>
              Business Division
              <RequiredMark />
            </label>

            <div className="relative">
              <select
                id="contact-division"
                name="division"
                required
                disabled={isSubmitting}
                value={form.division}
                onChange={(event) => update("division", event.target.value)}
                aria-invalid={Boolean(errors.division)}
                aria-describedby={
                  errors.division ? "division-error" : undefined
                }
                className={`${inputClass("division")} appearance-none pr-10 ${
                  !form.division ? "!text-[var(--apex-text-secondary)]" : ""
                }`}
              >
                <option value="" disabled>
                  Select a business division
                </option>

                {divisionOptions.map((division) => (
                  <option
                    key={division}
                    value={division}
                    className="bg-[var(--apex-bg)] text-[var(--apex-text-primary)]"
                  >
                    {division}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--apex-text-secondary)]"
              />
            </div>

            <FieldError id="division-error" message={errors.division} />
          </div>

          {/* Requirements */}
          <div className="min-w-0">
            <label htmlFor="contact-message" className={labelClass}>
              Your Requirements
              <RequiredMark />
            </label>

            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              maxLength={1500}
              disabled={isSubmitting}
              value={form.message}
              onChange={(event) => update("message", event.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? "message-error message-count" : "message-count"
              }
              className={`${inputClass("message")} min-h-[130px] resize-y`}
              placeholder="Tell us about the products, services, quantities or technical requirements you need..."
            />

            <div className="mt-2 flex items-start justify-between gap-3">
              <FieldError id="message-error" message={errors.message} />

              <span
                id="message-count"
                className={`ml-auto shrink-0 text-[11px] tabular-nums ${
                  form.message.length >= 1500
                    ? "text-[#F28C28]"
                    : "text-[var(--apex-text-secondary)]"
                }`}
              >
                {form.message.length} / 1500
              </span>
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-lg bg-[#F28C28] px-6 py-3.5 text-sm font-bold text-[#101820] transition-colors duration-300 hover:bg-[#FF9F43] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F28C28] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Loader2
                  size={20}
                  className="animate-spin"
                  aria-hidden="true"
                />
                Submitting Enquiry...
              </>
            ) : (
              <>
                <Send size={18} aria-hidden="true" />
                Submit Enquiry
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                />
              </>
            )}
          </button>

          {/* Privacy information */}
          <div className="flex items-start gap-2.5 rounded-lg border border-[var(--apex-border)] bg-[var(--apex-bg)] p-3.5">
            <ShieldCheck
              size={18}
              strokeWidth={1.7}
              className="mt-0.5 shrink-0 text-[#F28C28]"
              aria-hidden="true"
            />

            <p className="text-xs leading-[1.75] text-[var(--apex-text-secondary)]">
              Your information will be submitted to Apex Group for processing
              your business enquiry.
            </p>
          </div>
        </form>
      </div>
    </>
  );
}

export default BusinessEnquiryForm;
