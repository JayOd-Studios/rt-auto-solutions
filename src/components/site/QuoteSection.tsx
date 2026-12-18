"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Info, Mail, Phone } from "lucide-react";
import { toast } from "sonner";
import Magnet from "@/components/Magnet";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { Separator } from "@/components/ui/separator";
import { Button, buttonVariants } from "@/components/ui/button";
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
import { asset } from "@/lib/asset";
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
  "h-12 min-h-11 w-full rounded-none border border-bone/25 bg-coal-2 px-3.5 text-base text-bone placeholder:text-[#948e83] transition-colors focus-visible:border-orange focus-visible:ring-2 focus-visible:ring-orange/60 aria-invalid:border-[#ff9a7d] aria-invalid:ring-2 aria-invalid:ring-[#ff9a7d]/30";

const labelClass = "label-mono block text-[#d4cfc4]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-1.5 flex items-start gap-1.5 font-mono text-[11px] leading-snug tracking-[0.01em] text-[#ffb39d]"
    >
      <AlertCircle aria-hidden="true" className="mt-px size-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

/**
 * EFFECTS:
 *  - "Beam Focus": Magic UI BorderBeam traces the quote panel border (this panel only).
 *  - "Form Swap": Motion springs cross-fade between the form and the success state;
 *    Magnet pulls the submit button slightly toward the cursor.
 */
export default function QuoteSection({
  selection,
  onServiceChange,
}: {
  selection: { service: string; nonce: number };
  onServiceChange: (service: string) => void;
}) {
  const formTopRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const lastMailtoRef = useRef("");
  const [lastNonce, setLastNonce] = useState(selection.nonce);

  // Preselect a service when a service row sends the visitor here.
  // React's "adjust state on prop change" pattern: no effect, no extra render pass.
  if (selection.nonce !== lastNonce) {
    setLastNonce(selection.nonce);
    if (selection.service) {
      const service = selection.service;
      setValues((prev) => ({ ...prev, service }));
      setErrors((prev) => (prev.service ? { ...prev, service: undefined } : prev));
      if (status === "sent") setStatus("idle");
    }
  }

  const setField = (key: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key === "service") onServiceChange(value);
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateQuote(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((key) => nextErrors[key]);
    if (firstInvalid) {
      toast.error("Please check the highlighted fields.");
      const field = document.getElementById(FIELD_IDS[firstInvalid]);
      field?.focus();
      return;
    }

    const mailto = buildMailto(values);
    lastMailtoRef.current = mailto;
    launchMailto(mailto);
    setStatus("sent");
    toast.success("Email draft ready", {
      description: "Send it from your email app to finish your quote request.",
    });
  };

  const startOver = () => {
    setStatus("idle");
    setValues({ ...EMPTY_FORM, service: selection.service });
    setErrors({});
    window.setTimeout(() => document.getElementById("quote-name")?.focus(), 80);
  };

  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="relative scroll-mt-20 border-t border-ink/10 bg-bone py-20 text-ink md:scroll-mt-24 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <BlurFade inView>
              <p className="label-mono flex items-center gap-3 text-orange-ink">
                <span aria-hidden="true" className="inline-block h-px w-7 bg-orange-ink" />
                04 — Request a Quote
              </p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={16}>
              <h2
                id="quote-heading"
                className="mt-4 font-display text-[clamp(2.4rem,5.2vw,4.4rem)] uppercase leading-[0.9] tracking-[-0.004em] text-ink"
              >
                Tell us what is going on with your car.
              </h2>
            </BlurFade>
            <BlurFade inView delay={0.12} offset={14}>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted-light md:text-lg">
                Share a few details and we will get back to you during shop hours with next
                steps. If it is urgent, call the shop and we will help right away.
              </p>
            </BlurFade>

            <BlurFade inView delay={0.16} offset={14}>
              <a
                href={SITE.phoneHref}
                className="mt-6 inline-flex min-h-12 items-center gap-3 border border-ink/20 bg-bone-2 px-4 py-3 transition-colors hover:border-orange-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-ink"
              >
                <Phone aria-hidden="true" className="size-4 shrink-0 text-orange-ink" />
                <span className="flex flex-col leading-tight">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-light">
                    Call the shop
                  </span>
                  <span className="font-display text-xl uppercase tracking-wide text-ink">
                    {SITE.phoneDisplay}
                  </span>
                </span>
              </a>
            </BlurFade>

            <BlurFade inView delay={0.2} offset={14} className="mt-8 hidden sm:block">
              <div className="relative aspect-[4/3] w-full max-w-[400px] overflow-hidden border border-ink/15">
                <Image
                  src={asset("/images/hands-engine.webp")}
                  alt="A mechanic's gloved hands working on an engine with a socket wrench"
                  fill
                  sizes="(min-width: 1024px) 400px, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,12,11,0)_55%,rgba(12,12,11,0.88)_100%)]"
                />
                <p className="absolute inset-x-0 bottom-0 p-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-bone">
                  Every vehicle treated like our own
                </p>
              </div>
            </BlurFade>
          </div>

          <div className="lg:col-span-8">
            <BlurFade inView delay={0.08} offset={18}>
              <div
                ref={formTopRef}
                className="relative overflow-hidden rounded-none border border-bone/15 bg-coal p-5 text-bone sm:p-7 md:p-10"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 motion-reduce:hidden"
                >
                  <BorderBeam
                    size={320}
                    duration={10}
                    colorFrom="#ff5a1a"
                    colorTo="#ffd0a8"
                    borderWidth={2}
                  />
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  {status === "idle" ? (
                    <motion.div
                      key="quote-form"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="flex items-start gap-3 border border-bone/15 bg-coal-2 px-4 py-3.5">
                        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-orange" />
                        <p className="text-[14px] leading-relaxed text-[#e0dbd1] md:text-[15px]">
                          <strong className="font-semibold text-bone">
                            This form opens your email app.
                          </strong>{" "}
                          Submitting fills in an email to{" "}
                          <span className="whitespace-nowrap font-mono text-[13px] text-orange-soft">
                            {SITE.email}
                          </span>{" "}
                          with your details. Nothing is sent from this website.
                        </p>
                      </div>

                      <Separator className="mt-5 bg-bone/12" />

                      <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="mt-6 grid gap-x-5 gap-y-5 md:grid-cols-6"
                        aria-label="Request a quote"
                      >
                        <div className="md:col-span-3">
                          <label htmlFor="quote-name" className={labelClass}>
                            Name <span className="text-orange">(required)</span>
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
                            Email <span className="text-orange">(required)</span>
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
                            Vehicle year <span className="text-orange">(required)</span>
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
                            className={cn(fieldClass, "mt-2")}
                          />
                          <FieldError id="quote-year-error" message={errors.year} />
                        </div>

                        <div className="md:col-span-2">
                          <label htmlFor="quote-make" className={labelClass}>
                            Make <span className="text-orange">(required)</span>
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
                            Model <span className="text-orange">(required)</span>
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
                            Service needed <span className="text-orange">(required)</span>
                          </label>
                          <Select
                            value={values.service || null}
                            onValueChange={(value) => setField("service", (value as string) ?? "")}
                          >
                            <SelectTrigger
                              id="quote-service"
                              aria-required="true"
                              aria-invalid={Boolean(errors.service)}
                              aria-describedby={errors.service ? "quote-service-error" : undefined}
                              className="mt-2 h-12! min-h-11 w-full min-w-0 rounded-none! border-bone/25 bg-coal-2 px-3.5 text-base text-bone data-placeholder:text-[#948e83] focus-visible:border-orange focus-visible:ring-2 focus-visible:ring-orange/60 aria-invalid:border-[#ff9a7d]"
                            >
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                            <SelectContent className="rounded-none border border-bone/15 bg-[#1c1b19] text-bone">
                              {SERVICE_NAMES.map((name) => (
                                <SelectItem
                                  key={name}
                                  value={name}
                                  className="min-h-11 rounded-none px-3 text-[15px] focus:bg-orange focus:text-ink"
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
                            Description <span className="text-orange">(required)</span>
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
                              errors.description
                                ? "quote-description-error"
                                : "quote-description-hint"
                            }
                            className={cn(fieldClass, "mt-2 min-h-[132px] py-3 leading-relaxed")}
                          />
                          <p
                            id="quote-description-hint"
                            className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted-dark"
                          >
                            The more detail you give, the more useful our reply will be.
                          </p>
                          <FieldError id="quote-description-error" message={errors.description} />
                        </div>

                        <div className="flex flex-col gap-4 md:col-span-6 md:flex-row md:items-center md:justify-between">
                          <Magnet
                            padding={50}
                            magnetStrength={13}
                            maxOffset={6}
                            wrapperClassName="inline-block self-start"
                          >
                            <motion.div
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.97 }}
                              transition={{ type: "spring", stiffness: 420, damping: 26 }}
                            >
                              <Button
                                type="submit"
                                size="lg"
                                className="group h-13 min-h-12 items-center gap-2.5 rounded-none bg-orange px-7 font-mono text-xs font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-bone hover:text-ink focus-visible:ring-2 focus-visible:ring-bone"
                              >
                                Open my email draft
                                <span
                                  aria-hidden="true"
                                  className="text-base leading-none transition-transform duration-200 group-hover:translate-x-1"
                                >
                                  →
                                </span>
                              </Button>
                            </motion.div>
                          </Magnet>
                          <p className="max-w-xs font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.1em] text-muted-dark">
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
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="py-2"
                    >
                      <span className="grid size-14 place-items-center bg-orange text-ink">
                        <CheckCircle2 aria-hidden="true" className="size-7" />
                      </span>
                      <p className="label-mono mt-5 text-orange">Step 1 of 2 done</p>
                      <h3 className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] uppercase leading-[0.95] text-bone">
                        Your email draft is ready.
                      </h3>
                      <p className="mt-4 max-w-xl text-base leading-relaxed text-[#d4cfc4]">
                        We opened your email app with these details addressed to{" "}
                        <span className="font-mono text-[14px] text-orange-soft">{SITE.email}</span>
                        . Review the draft and press send. Your request is not sent until you do.
                      </p>

                      <dl className="mt-7 grid gap-x-8 gap-y-4 border border-bone/15 bg-coal-2 p-5 sm:grid-cols-2 md:p-6">
                        {(Object.keys(FIELD_IDS) as (keyof FormValues)[]).map((key) => (
                          <div key={key} className={key === "description" ? "sm:col-span-2" : undefined}>
                            <dt className="label-mono text-muted-dark">{FIELD_LABELS[key]}</dt>
                            <dd className="mt-1 break-words text-[15px] leading-relaxed text-bone">
                              {values[key]}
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
                          className="h-12 min-h-12 items-center gap-2 rounded-none bg-orange px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-bone focus-visible:ring-2 focus-visible:ring-bone"
                        >
                          <Mail aria-hidden="true" className="size-4" />
                          Open the email draft again
                        </Button>
                        <Button
                          type="button"
                          size="lg"
                          variant="outline"
                          onClick={startOver}
                          className="h-12 min-h-12 items-center rounded-none border-bone/30 bg-transparent px-6 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-bone transition-colors hover:border-bone hover:bg-bone hover:text-ink focus-visible:ring-2 focus-visible:ring-orange"
                        >
                          Start a new request
                        </Button>
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-muted-dark">
                        No email app opened? Email us directly at{" "}
                        <a
                          href={`mailto:${SITE.email}`}
                          className="font-mono text-[13px] text-orange-soft underline decoration-orange decoration-2 underline-offset-4 hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                        >
                          {SITE.email}
                        </a>{" "}
                        or call{" "}
                        <a
                          href={SITE.phoneHref}
                          className="font-mono text-[13px] text-orange-soft underline decoration-orange decoration-2 underline-offset-4 hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                        >
                          {SITE.phoneDisplay}
                        </a>
                        .
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </BlurFade>

            <p className="mt-4 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-muted-light">
              Prefer to talk?{" "}
              <a
                href={SITE.phoneHref}
                className={cn(
                  buttonVariants({ variant: "link" }),
                  "inline-flex min-h-11 items-center p-0 font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-orange-ink underline decoration-orange decoration-2 underline-offset-4 hover:text-ink",
                )}
              >
                Call {SITE.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
