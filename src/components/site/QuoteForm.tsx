"use client";

import { useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Info, Mail } from "lucide-react";
import { toast } from "sonner";
import { BorderBeam } from "@/components/ui/border-beam";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";
import { SERVICE_NAMES } from "@/lib/services";

type FormValues = {
  name: string;
  email: string;
  year: string;
  make: string;
  model: string;
  service: string;
  description: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_FORM: FormValues = {
  name: "",
  email: "",
  year: "",
  make: "",
  model: "",
  service: "",
  description: "",
};

const FIELD_ORDER: (keyof FormValues)[] = [
  "name",
  "email",
  "year",
  "make",
  "model",
  "service",
  "description",
];

const FIELD_IDS: Record<keyof FormValues, string> = {
  name: "quote-name",
  email: "quote-email",
  year: "quote-year",
  make: "quote-make",
  model: "quote-model",
  service: "quote-service",
  description: "quote-description",
};

const FIELD_LABELS: Record<keyof FormValues, string> = {
  name: "Name",
  email: "Email",
  year: "Year",
  make: "Make",
  model: "Model",
  service: "Service needed",
  description: "Description",
};

function getMaxYear() {
  return new Date().getFullYear() + 1;
}

export function validateQuote(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const year = values.year.trim();
  const make = values.make.trim();
  const model = values.model.trim();
  const service = values.service.trim();
  const description = values.description.trim();

  if (name.length < 2) errors.name = "Enter your name (at least 2 characters).";

  if (!email) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Enter a valid email address, like name@example.com.";

  if (!/^\d{4}$/.test(year)) errors.year = "Enter a 4-digit year, like 2018.";
  else {
    const yearNumber = Number(year);
    if (yearNumber < 1900 || yearNumber > getMaxYear())
      errors.year = `Enter a year between 1900 and ${getMaxYear()}.`;
  }

  if (make.length < 2) errors.make = "Enter the vehicle make, like Toyota.";
  if (model.length < 1) errors.model = "Enter the vehicle model, like Corolla.";
  if (!service || !SERVICE_NAMES.includes(service))
    errors.service = "Choose the service you need.";

  if (description.length < 10)
    errors.description = "Tell us a little more (at least 10 characters).";

  return errors;
}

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

const fieldClass =
  "h-12 min-h-11 w-full rounded-none border border-[#6b6b6b] bg-black px-3.5 text-base text-white placeholder:text-[#9a9a9a] transition-colors focus-visible:border-[#c3bcbb] focus-visible:ring-2 focus-visible:ring-[#c3bcbb]/40 aria-invalid:border-white aria-invalid:ring-2 aria-invalid:ring-white/25";

const labelClass = "label-mono block text-[#e8e8e8]";

const primaryButtonClass =
  "h-13 min-h-12 items-center gap-2.5 rounded-none border border-[#c3bcbb]/70 bg-black px-7 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#c3bcbb] hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]";

const outlineButtonClass =
  "h-12 min-h-12 items-center rounded-none border border-[#c3bcbb]/40 bg-black px-6 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e8e8e8] transition-colors hover:bg-[#c3bcbb] hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-1.5 flex items-start gap-1.5 font-mono text-[11px] leading-snug tracking-[0.01em] text-white"
    >
      <AlertCircle aria-hidden="true" className="mt-px size-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

/**
 * EFFECT: "Beam Focus" — Magic UI BorderBeam traces the quote panel border (this panel
 * only) in silver; Motion swaps the form and the success panel with a short cross-fade.
 * A service link like /quote?service=Brakes preselects that service in the form.
 */
export default function QuoteForm() {
  const searchParams = useSearchParams();
  const requested = searchParams.get("service") ?? "";
  const preselected = SERVICE_NAMES.includes(requested) ? requested : "";

  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const lastMailtoRef = useRef("");

  // The service from the link is used until the visitor picks one in the form.
  const effectiveService = values.service || preselected;
  const effectiveValues: FormValues = { ...values, service: effectiveService };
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = effectiveValues;
    const nextErrors = validateQuote(data);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((key) => nextErrors[key]);
    if (firstInvalid) {
      toast.error("Please check the highlighted fields.");
      const field = document.getElementById(FIELD_IDS[firstInvalid]);
      field?.focus();
      return;
    }

    const mailto = buildMailto(data);
    lastMailtoRef.current = mailto;
    launchMailto(mailto);
    setSubmitted(data);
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
    window.setTimeout(() => document.getElementById("quote-name")?.focus(), 80);
  };

  return (
    <div className="relative overflow-hidden border border-[#c3bcbb]/20 bg-[#060606] p-5 text-white sm:p-7 md:p-9">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
        <BorderBeam size={300} duration={12} colorFrom="#c3bcbb" colorTo="#ffffff" borderWidth={2} />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {status === "idle" ? (
          <motion.div
            key="quote-form"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start gap-3 border border-[#c3bcbb]/20 bg-black px-4 py-3.5">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#c3bcbb]" />
              <p className="text-[14px] leading-relaxed text-[#e8e8e8] md:text-[15px]">
                <strong className="font-semibold text-white">This form opens your email app.</strong>{" "}
                Submitting fills in an email to{" "}
                <span className="whitespace-nowrap font-mono text-[13px] text-[#c3bcbb]">
                  {SITE.email}
                </span>{" "}
                with your details. Nothing is sent from this website.
              </p>
            </div>

            <Separator className="mt-5 bg-[#c3bcbb]/15" />

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 grid gap-x-5 gap-y-5 md:grid-cols-6"
              aria-label="Request a quote"
            >
              <div className="md:col-span-3">
                <label htmlFor="quote-name" className={labelClass}>
                  Name <span className="text-[#c3bcbb]">(required)</span>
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
                  className={cn(fieldClass, "mt-2")}
                />
                <FieldError id="quote-name-error" message={errors.name} />
              </div>

              <div className="md:col-span-3">
                <label htmlFor="quote-email" className={labelClass}>
                  Email <span className="text-[#c3bcbb]">(required)</span>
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
                  className={cn(fieldClass, "mt-2")}
                />
                <FieldError id="quote-email-error" message={errors.email} />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="quote-year" className={labelClass}>
                  Vehicle year <span className="text-[#c3bcbb]">(required)</span>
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
                  onChange={(event) => setField("year", event.target.value.replace(/[^\d]/g, ""))}
                  aria-required="true"
                  aria-invalid={Boolean(errors.year)}
                  aria-describedby={errors.year ? "quote-year-error" : undefined}
                  className={cn(fieldClass, "mt-2")}
                />
                <FieldError id="quote-year-error" message={errors.year} />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="quote-make" className={labelClass}>
                  Make <span className="text-[#c3bcbb]">(required)</span>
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
                  className={cn(fieldClass, "mt-2")}
                />
                <FieldError id="quote-make-error" message={errors.make} />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="quote-model" className={labelClass}>
                  Model <span className="text-[#c3bcbb]">(required)</span>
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
                  className={cn(fieldClass, "mt-2")}
                />
                <FieldError id="quote-model-error" message={errors.model} />
              </div>

              <div className="md:col-span-6">
                <label htmlFor="quote-service" className={labelClass}>
                  Service needed <span className="text-[#c3bcbb]">(required)</span>
                </label>
                <Select
                  value={effectiveService || null}
                  onValueChange={(value) => setField("service", (value as string) ?? "")}
                >
                  <SelectTrigger
                    id="quote-service"
                    aria-required="true"
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? "quote-service-error" : undefined}
                    className="mt-2 h-12! min-h-11 w-full min-w-0 rounded-none! border-[#6b6b6b] bg-black px-3.5 text-base text-white data-placeholder:text-[#9a9a9a] focus-visible:border-[#c3bcbb] focus-visible:ring-2 focus-visible:ring-[#c3bcbb]/40 aria-invalid:border-white"
                  >
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent className="rounded-none border border-[#c3bcbb]/25 bg-black text-white">
                    {SERVICE_NAMES.map((name) => (
                      <SelectItem
                        key={name}
                        value={name}
                        className="min-h-11 rounded-none px-3 text-[15px] focus:bg-[#c3bcbb] focus:text-[#1a1a1a]"
                      >
                        {name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError id="quote-service-error" message={errors.service} />
              </div>

              <div className="md:col-span-6">
                <label htmlFor="quote-description" className={labelClass}>
                  Description <span className="text-[#c3bcbb]">(required)</span>
                </label>
                <Textarea
                  id="quote-description"
                  name="description"
                  rows={5}
                  placeholder="What is the vehicle doing? Sounds, warning lights, when it started, and anything you have already tried."
                  value={values.description}
                  onChange={(event) => setField("description", event.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={
                    errors.description ? "quote-description-error" : "quote-description-hint"
                  }
                  className={cn(fieldClass, "mt-2 min-h-[132px] py-3 leading-relaxed")}
                />
                <p
                  id="quote-description-hint"
                  className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#c3bcbb]"
                >
                  The more detail you give, the more useful our reply will be.
                </p>
                <FieldError id="quote-description-error" message={errors.description} />
              </div>

              <div className="flex flex-col gap-4 md:col-span-6 md:flex-row md:items-center md:justify-between">
                <Button type="submit" size="lg" className={cn(primaryButtonClass, "group")}>
                  Open my email draft
                  <span
                    aria-hidden="true"
                    className="text-base leading-none transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Button>
                <p className="max-w-xs font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.1em] text-[#c3bcbb]">
                  Opens your email app. No email is sent from this site.
                </p>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="quote-success"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="py-2"
          >
            <span className="grid size-14 place-items-center bg-[#c3bcbb] text-[#1a1a1a]">
              <CheckCircle2 aria-hidden="true" className="size-7" />
            </span>
            <p className="label-mono mt-5 text-[#c3bcbb]">Step 1 of 2 done</p>
            <h3 className="mt-2 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
              Your email draft is ready.
            </h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#e8e8e8]">
              We opened your email app with these details addressed to{" "}
              <span className="font-mono text-[14px] text-[#c3bcbb]">{SITE.email}</span>. Review
              the draft and press send. Your request is not sent until you do.
            </p>

            <dl className="mt-7 grid gap-x-8 gap-y-4 border border-[#c3bcbb]/20 bg-black p-5 sm:grid-cols-2 md:p-6">
              {(Object.keys(FIELD_IDS) as (keyof FormValues)[]).map((key) => (
                <div key={key} className={key === "description" ? "sm:col-span-2" : undefined}>
                  <dt className="label-mono text-[#c3bcbb]">{FIELD_LABELS[key]}</dt>
                  <dd className="mt-1 break-words text-[15px] leading-relaxed text-white">
                    {shownValues[key]}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                type="button"
                size="lg"
                onClick={() => {
                  launchMailto(lastMailtoRef.current);
                  toast.info("Opening your email app again…");
                }}
                className={primaryButtonClass}
              >
                <Mail aria-hidden="true" className="size-4" />
                Open the email draft again
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={startOver}
                className={outlineButtonClass}
              >
                Start a new request
              </Button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#c3bcbb]">
              No email app opened? Email us directly at{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="font-mono text-[13px] text-[#c3bcbb] underline decoration-[#c3bcbb] decoration-2 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
              >
                {SITE.email}
              </a>{" "}
              or call{" "}
              <a
                href={SITE.phoneHref}
                className="font-mono text-[13px] text-[#c3bcbb] underline decoration-[#c3bcbb] decoration-2 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
              >
                {SITE.phoneDisplay}
              </a>
              .
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
