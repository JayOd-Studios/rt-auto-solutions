"use client";

import { useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { AlertCircle, CheckCircle2, Info, Mail } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SITE } from "@/lib/site";
import { SERVICE_OPTIONS } from "@/lib/services";

export type FormValues = {
  service: string;
  urgency: string;
  year: string;
  make: string;
  model: string;
  name: string;
  email: string;
  description: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_FORM: FormValues = {
  service: "",
  urgency: "",
  year: "",
  make: "",
  model: "",
  name: "",
  email: "",
  description: "",
};

export const URGENCY_OPTIONS = [
  "As soon as possible",
  "Within the next week",
  "Planning ahead",
  "Not sure yet",
];

const STEPS = [
  { title: "Service and timing", fields: ["service", "urgency"] as (keyof FormValues)[] },
  { title: "Vehicle", fields: ["year", "make", "model"] as (keyof FormValues)[] },
  { title: "Contact", fields: ["name", "email", "description"] as (keyof FormValues)[] },
];

const FIELD_ORDER: (keyof FormValues)[] = [
  "service",
  "urgency",
  "year",
  "make",
  "model",
  "name",
  "email",
  "description",
];

const FIELD_IDS: Record<keyof FormValues, string> = {
  service: "quote-service",
  urgency: "quote-urgency-0",
  year: "quote-year",
  make: "quote-make",
  model: "quote-model",
  name: "quote-name",
  email: "quote-email",
  description: "quote-description",
};

const FIELD_LABELS: Record<keyof FormValues, string> = {
  service: "Service needed",
  urgency: "Timing",
  year: "Year",
  make: "Make",
  model: "Model",
  name: "Name",
  email: "Email",
  description: "Description",
};

function getMaxYear() {
  return new Date().getFullYear() + 1;
}

/** Validate every field. No invented rules: year must be a real 4-digit year, email must look like one. */
export function validateQuote(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const year = values.year.trim();
  const make = values.make.trim();
  const model = values.model.trim();
  const service = values.service.trim();
  const urgency = values.urgency.trim();
  const description = values.description.trim();

  if (!service || !SERVICE_OPTIONS.includes(service))
    errors.service = "Choose the service you need.";
  if (!URGENCY_OPTIONS.includes(urgency)) errors.urgency = "Choose when you need the work done.";

  if (!/^\d{4}$/.test(year)) errors.year = "Enter a 4-digit year, like 2018.";
  else {
    const yearNumber = Number(year);
    if (yearNumber < 1900 || yearNumber > getMaxYear())
      errors.year = `Enter a year between 1900 and ${getMaxYear()}.`;
  }
  if (make.length < 2) errors.make = "Enter the vehicle make, like Toyota.";
  if (model.length < 1) errors.model = "Enter the vehicle model, like Corolla.";

  if (name.length < 2) errors.name = "Enter your name (at least 2 characters).";
  if (!email) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Enter a valid email address, like name@example.com.";
  if (description.length < 10)
    errors.description = "Tell us a little more (at least 10 characters).";

  return errors;
}

/** Validate one step of the form. */
export function validateStep(step: number, values: FormValues): FormErrors {
  const all = validateQuote(values);
  const errors: FormErrors = {};
  for (const field of STEPS[step]?.fields ?? []) {
    if (all[field]) errors[field] = all[field];
  }
  return errors;
}

/** Email draft with the request details, addressed to the shop. */
export function buildMailto(values: FormValues): string {
  const subject = `Quote request: ${values.service} — ${values.year} ${values.make} ${values.model}`;
  const body = [
    "Hi RT Auto Solutions,",
    "",
    "I would like a quote for the following:",
    "",
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Vehicle: ${values.year.trim()} ${values.make.trim()} ${values.model.trim()}`,
    `Service needed: ${values.service.trim()}`,
    `Timing: ${values.urgency.trim()}`,
    "",
    "Details:",
    values.description.trim(),
    "",
    "Thanks,",
    values.name.trim(),
  ].join("\n");

  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function launchMailto(href: string) {
  if (!href) return;
  const link = document.createElement("a");
  link.href = href;
  link.rel = "noopener";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

const labelClass = "block text-[15px] font-semibold text-[#141414]";
const reqClass = "font-normal text-[#55585c]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-[14px] leading-snug text-[#141414]">
      <AlertCircle aria-hidden="true" className="mt-px size-4 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

function focusField(key: keyof FormValues) {
  const field = document.getElementById(FIELD_IDS[key]);
  field?.focus();
}

/**
 * Three-step quote form: service and timing, vehicle, contact. Each step is
 * checked before the next opens, and the final step opens the visitor's email
 * app with a draft addressed to inquiry@rt-autosolutions.ca. Motion (LazyMotion
 * m.div) only fades and shifts the current step; reduced motion turns it off.
 * ?service= preselects a service until the visitor picks one in the form.
 */
export default function QuoteForm() {
  const searchParams = useSearchParams();
  const requested = searchParams.get("service") ?? "";
  const preselected = SERVICE_OPTIONS.includes(requested) ? requested : "";

  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const lastMailtoRef = useRef("");
  const reduceMotion = useReducedMotion();

  const effectiveValues: FormValues = {
    ...values,
    service: values.service || preselected,
  };
  const shownValues = submitted ?? effectiveValues;

  const setField = (key: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const goNext = () => {
    const nextErrors = validateStep(step, effectiveValues);
    setErrors(nextErrors);
    const firstInvalid = STEPS[step]?.fields.find((key) => nextErrors[key]);
    if (firstInvalid) {
      window.setTimeout(() => focusField(firstInvalid), 0);
      return;
    }
    setDirection(1);
    setStep((current) => Math.min(current + 1, STEPS.length - 1));
  };

  const goBack = () => {
    setErrors({});
    setDirection(-1);
    setStep((current) => Math.max(current - 1, 0));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < STEPS.length - 1) {
      goNext();
      return;
    }

    const nextErrors = validateQuote(effectiveValues);
    setErrors(nextErrors);
    const firstInvalid = FIELD_ORDER.find((key) => nextErrors[key]);
    if (firstInvalid) {
      toast.error("Please check the highlighted fields.");
      const invalidStep = STEPS.findIndex((item) => item.fields.includes(firstInvalid));
      if (invalidStep >= 0 && invalidStep !== step) {
        setDirection(invalidStep > step ? 1 : -1);
        setStep(invalidStep);
      }
      window.setTimeout(() => focusField(firstInvalid), 0);
      return;
    }

    const mailto = buildMailto(effectiveValues);
    lastMailtoRef.current = mailto;
    launchMailto(mailto);
    setSubmitted(effectiveValues);
    setStatus("sent");
    toast.success("Email draft ready", {
      description: "Send it from your email app to finish your quote request.",
    });
  };

  const startOver = () => {
    setStatus("idle");
    setSubmitted(null);
    setValues(EMPTY_FORM);
    setErrors({});
    setStep(0);
    setDirection(1);
    window.setTimeout(() => document.getElementById("quote-service")?.focus(), 80);
  };

  const offset = reduceMotion ? 0 : 16;

  return (
    <div className="card p-5 text-[#141414] sm:p-7 md:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === "idle" ? (
          <m.div
            key="quote-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start gap-3 border border-[#c9cdd2] bg-[#f7f7f5] px-4 py-3.5">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#141414]" />
              <p className="text-[15px] leading-relaxed text-[#2b2e31]">
                <strong className="font-semibold text-[#141414]">
                  This form opens your email app.
                </strong>{" "}
                Submitting fills in a draft to{" "}
                <span className="font-medium">{SITE.email}</span>. Nothing is sent from this
                website until you press send.
              </p>
            </div>

            {/* Step progress: text plus flat segments, orange marks the active step */}
            <div className="mt-6">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[15px] font-semibold text-[#141414]">
                  Step {step + 1} of {STEPS.length}: {STEPS[step].title}
                </p>
                <p className="text-[14px] text-[#55585c]" aria-live="polite">
                  {Math.round(((step + 1) / STEPS.length) * 100)}%
                </p>
              </div>
              <ol className="mt-2 flex gap-1.5" aria-hidden="true">
                {STEPS.map((item, index) => (
                  <li key={item.title} className="h-1.5 flex-1 rounded-[2px] bg-[#e4e3df]">
                    <span
                      className={
                        index <= step ? "block h-full rounded-[2px] bg-[#e85d04]" : "block h-full"
                      }
                    />
                  </li>
                ))}
              </ol>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6"
              aria-label="Request a quote"
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={step}
                  initial={{ opacity: 0, x: direction * offset }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -direction * offset }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  {step === 0 && (
                    <div className="grid gap-5">
                      <div>
                        <label htmlFor="quote-service" className={labelClass}>
                          Service needed <span className={reqClass}>(required)</span>
                        </label>
                        <Select
                          value={effectiveValues.service || null}
                          onValueChange={(value) => setField("service", (value as string) ?? "")}
                        >
                          <SelectTrigger
                            id="quote-service"
                            aria-required="true"
                            aria-invalid={Boolean(errors.service)}
                            aria-describedby={errors.service ? "quote-service-error" : undefined}
                            className="mt-2"
                          >
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            {SERVICE_OPTIONS.map((name) => (
                              <SelectItem key={name} value={name}>
                                {name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FieldError id="quote-service-error" message={errors.service} />
                      </div>

                      <fieldset aria-describedby={errors.urgency ? "quote-urgency-error" : undefined}>
                        <legend className={labelClass}>
                          When do you need the work done? <span className={reqClass}>(required)</span>
                        </legend>
                        <div className="mt-2 grid gap-2 sm:grid-cols-2">
                          {URGENCY_OPTIONS.map((option, index) => (
                            <label key={option} className="relative block cursor-pointer">
                              <input
                                id={`quote-urgency-${index}`}
                                type="radio"
                                name="urgency"
                                value={option}
                                checked={effectiveValues.urgency === option}
                                onChange={() => setField("urgency", option)}
                                className="peer sr-only"
                              />
                              <span className="flex min-h-12 items-center rounded-[6px] border border-[#6f7479] bg-white px-3.5 text-[15px] text-[#141414] transition-colors peer-checked:border-[#141414] peer-checked:bg-[#141414] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#141414]">
                                {option}
                              </span>
                            </label>
                          ))}
                        </div>
                        <FieldError id="quote-urgency-error" message={errors.urgency} />
                      </fieldset>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <p className="text-[15px] leading-relaxed text-[#55585c]">
                          Tell us the vehicle the request is for.
                        </p>
                      </div>
                      <div>
                        <label htmlFor="quote-year" className={labelClass}>
                          Year <span className={reqClass}>(required)</span>
                        </label>
                        <Input
                          id="quote-year"
                          name="year"
                          type="text"
                          inputMode="numeric"
                          autoComplete="off"
                          maxLength={4}
                          placeholder="2018"
                          value={values.year}
                          onChange={(event) =>
                            setField("year", event.target.value.replace(/[^\d]/g, ""))
                          }
                          aria-required="true"
                          aria-invalid={Boolean(errors.year)}
                          aria-describedby={errors.year ? "quote-year-error" : undefined}
                          className="mt-2"
                        />
                        <FieldError id="quote-year-error" message={errors.year} />
                      </div>
                      <div>
                        <label htmlFor="quote-make" className={labelClass}>
                          Make <span className={reqClass}>(required)</span>
                        </label>
                        <Input
                          id="quote-make"
                          name="make"
                          type="text"
                          autoComplete="off"
                          placeholder="Toyota"
                          value={values.make}
                          onChange={(event) => setField("make", event.target.value)}
                          aria-required="true"
                          aria-invalid={Boolean(errors.make)}
                          aria-describedby={errors.make ? "quote-make-error" : undefined}
                          className="mt-2"
                        />
                        <FieldError id="quote-make-error" message={errors.make} />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="quote-model" className={labelClass}>
                          Model <span className={reqClass}>(required)</span>
                        </label>
                        <Input
                          id="quote-model"
                          name="model"
                          type="text"
                          autoComplete="off"
                          placeholder="Corolla"
                          value={values.model}
                          onChange={(event) => setField("model", event.target.value)}
                          aria-required="true"
                          aria-invalid={Boolean(errors.model)}
                          aria-describedby={errors.model ? "quote-model-error" : undefined}
                          className="mt-2"
                        />
                        <FieldError id="quote-model-error" message={errors.model} />
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="quote-name" className={labelClass}>
                          Name <span className={reqClass}>(required)</span>
                        </label>
                        <Input
                          id="quote-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your full name"
                          value={values.name}
                          onChange={(event) => setField("name", event.target.value)}
                          aria-required="true"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "quote-name-error" : undefined}
                          className="mt-2"
                        />
                        <FieldError id="quote-name-error" message={errors.name} />
                      </div>
                      <div>
                        <label htmlFor="quote-email" className={labelClass}>
                          Email <span className={reqClass}>(required)</span>
                        </label>
                        <Input
                          id="quote-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          placeholder="name@example.com"
                          value={values.email}
                          onChange={(event) => setField("email", event.target.value)}
                          aria-required="true"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "quote-email-error" : undefined}
                          className="mt-2"
                        />
                        <FieldError id="quote-email-error" message={errors.email} />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="quote-description" className={labelClass}>
                          What is the vehicle doing? <span className={reqClass}>(required)</span>
                        </label>
                        <Textarea
                          id="quote-description"
                          name="description"
                          rows={5}
                          placeholder="Sounds, warning lights, when it started, and anything you have already tried."
                          value={values.description}
                          onChange={(event) => setField("description", event.target.value)}
                          aria-required="true"
                          aria-invalid={Boolean(errors.description)}
                          aria-describedby={
                            errors.description ? "quote-description-error" : "quote-description-hint"
                          }
                          className="mt-2"
                        />
                        <p id="quote-description-hint" className="mt-1.5 text-[14px] text-[#55585c]">
                          The more detail you give, the more useful our reply will be.
                        </p>
                        <FieldError id="quote-description-error" message={errors.description} />
                      </div>
                    </div>
                  )}
                </m.div>
              </AnimatePresence>

              <div className="mt-7 flex flex-col-reverse gap-3 border-t border-[#c9cdd2] pt-5 sm:flex-row sm:items-center sm:justify-between">
                {step === 0 ? (
                  <p className="text-[14px] text-[#55585c]">
                    Takes about a minute. No account needed.
                  </p>
                ) : (
                  <button type="button" onClick={goBack} className="btn btn-line">
                    Back
                  </button>
                )}

                {step < STEPS.length - 1 ? (
                  <button type="submit" className="btn btn-ink">
                    Continue
                    <span aria-hidden="true">→</span>
                  </button>
                ) : (
                  <button type="submit" className="btn btn-orange">
                    <Mail aria-hidden="true" className="size-4 shrink-0" />
                    Open my email draft
                  </button>
                )}
              </div>
            </form>
          </m.div>
        ) : (
          <m.div
            key="quote-success"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="grid size-12 place-items-center rounded-[10px] bg-[#141414] text-white">
              <CheckCircle2 aria-hidden="true" className="size-6" />
            </span>
            <h3 className="display mt-4 text-[clamp(1.8rem,3.4vw,2.5rem)] text-[#141414]">
              Your email draft is ready.
            </h3>
            <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-[#2b2e31]">
              We opened your email app with these details addressed to{" "}
              <span className="font-medium">{SITE.email}</span>. Review the draft and press send.
              Your request is not sent until you do.
            </p>

            <dl className="mt-6 grid gap-x-8 gap-y-4 border border-[#c9cdd2] bg-[#f7f7f5] p-5 sm:grid-cols-2">
              {(Object.keys(FIELD_IDS) as (keyof FormValues)[]).map((key) => (
                <div key={key} className={key === "description" ? "sm:col-span-2" : undefined}>
                  <dt className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#55585c]">
                    {FIELD_LABELS[key]}
                  </dt>
                  <dd className="mt-1 break-words text-[16px] leading-relaxed text-[#141414]">
                    {shownValues[key]}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  launchMailto(lastMailtoRef.current);
                  toast.info("Opening your email app again…");
                }}
                className="btn btn-orange"
              >
                <Mail aria-hidden="true" className="size-4 shrink-0" />
                Open the email draft again
              </button>
              <button type="button" onClick={startOver} className="btn btn-line">
                Start a new request
              </button>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#55585c]">
              No email app opened? Email us directly at{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="break-all font-medium text-[#141414] underline decoration-[#c9cdd2] decoration-2 underline-offset-4 transition-colors hover:decoration-[#141414]"
              >
                {SITE.email}
              </a>{" "}
              or call{" "}
              <a
                href={SITE.phoneHref}
                className="font-medium text-[#141414] underline decoration-[#c9cdd2] decoration-2 underline-offset-4 transition-colors hover:decoration-[#141414]"
              >
                {SITE.phoneDisplay}
              </a>
              .
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
