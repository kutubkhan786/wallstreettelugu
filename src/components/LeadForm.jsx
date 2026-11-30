import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { site } from "../data/site";
import {
  capitalOptions,
  enquiryFingerprint,
  experienceOptions,
  readReceipt,
  serviceOptions,
  submitEnquiry,
  writeReceipt,
} from "../lib/enquiry";
import { whatsappLink } from "../lib/whatsapp";
import { Button } from "./Button";
import { Container } from "./Container";

const fieldClass =
  "w-full border border-white/10 bg-ink px-4 py-3 text-sm text-white outline-none placeholder:text-muted/60 focus:border-gold";

function Field({ id, label, error, children }) {
  return (
    <label className="block" htmlFor={id}>
      <span className="mb-2 block text-[11px] tracking-[0.16em] text-muted uppercase">{label}</span>
      {children}
      {error && (
        <span id={`${id}-error`} className="mt-2 block text-xs text-gold-soft">
          {error}
        </span>
      )}
    </label>
  );
}

export function LeadForm({ intro = true }) {
  const [params] = useSearchParams();
  const requested = params.get("service");
  const initialService = serviceOptions.includes(requested) ? requested : "";
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      whatsapp: "",
      service: initialService,
      experience: "",
      capitalRange: "",
      message: "",
    },
  });

  useEffect(() => {
    if (serviceOptions.includes(requested)) setValue("service", requested);
  }, [requested, setValue]);

  const [tick, setTick] = useState(0);
  const [errorNotice, setErrorNotice] = useState(false);
  const values = watch();
  const fingerprint = values.email ? enquiryFingerprint(values) : "";
  const existing = fingerprint ? readReceipt(fingerprint) : null;
  void tick;

  useEffect(() => {
    setErrorNotice(false);
  }, [fingerprint]);

  const onSubmit = async (formValues) => {
    const id = enquiryFingerprint(formValues);
    const prior = readReceipt(id);
    if (prior) {
      setTick((value) => value + 1);
      return;
    }

    const whatsapp = formValues.whatsapp.replace(/[\s()-]/g, "");
    const result = await submitEnquiry({
      fullName: formValues.fullName.trim(),
      email: formValues.email.trim(),
      whatsapp,
      service: formValues.service,
      experience: formValues.experience,
      capitalRange: formValues.capitalRange,
      message: formValues.message.trim(),
      submittedAt: new Date().toISOString(),
    });

    if (result.status === "saved" || result.status === "unconfigured") {
      writeReceipt(id, result.status);
      setErrorNotice(false);
      setTick((value) => value + 1);
      return;
    }
    setErrorNotice(true);
  };

  const status = existing;
  const followUp = whatsappLink(
    `Hello Wall Street Telugu. My name is ${values.fullName || ""}. I am interested in ${values.service || "your community"}.`,
  );

  return (
    <section id="enquire" className="scroll-mt-28 py-20 md:py-28">
      <Container className={intro ? "grid items-start gap-12 lg:grid-cols-12" : ""}>
        {intro && (
          <div className="lg:col-span-5">
            <p className="eyebrow">11 — Enquire</p>
            <h2 className="mt-4 text-4xl text-white md:text-5xl">
              Your trading journey starts with the right connection.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Tell us which room you want. The free Telegram community is open now. VIP, copy
              trading, and education start with this form.
            </p>
            <Button href={site.telegram} className="mt-8">
              Join free Telegram
            </Button>
          </div>
        )}
        <div className={intro ? "border border-white/10 bg-panel p-6 md:p-8 lg:col-span-7" : "mx-auto max-w-3xl border border-white/10 bg-panel p-6 md:p-8"}>
          {status === "saved" && (
            <div role="status" className="mb-6 border border-gold/40 px-4 py-4">
              <h3 className="text-xl text-white">Thank you.</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Your enquiry has been sent. A reply can use the details you provided. The same request
                will not be submitted again in this browser session.
              </p>
              {followUp && (
                <Button href={followUp} variant="ghost" className="mt-4">
                  Continue on WhatsApp
                </Button>
              )}
            </div>
          )}
          {status === "unconfigured" && (
            <div role="status" className="mb-6 border border-white/15 px-4 py-4">
              <h3 className="text-xl text-white">This enquiry was not saved.</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                We could not store this enquiry from the site yet. Join the Telegram community and
                send the same note there.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button href={site.telegram}>Join free Telegram</Button>
                {followUp && (
                  <Button href={followUp} variant="ghost">
                    WhatsApp
                  </Button>
                )}
              </div>
            </div>
          )}
          {errorNotice && !status && (
            <p role="alert" className="mb-4 text-sm text-gold-soft">
              The enquiry could not be sent. Nothing was saved. You can try again.
            </p>
          )}
          <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Field id="fullName" label="Full name" error={errors.fullName?.message}>
              <input
                id="fullName"
                className={fieldClass}
                autoComplete="name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                {...register("fullName", {
                  required: "Enter your full name.",
                  minLength: { value: 2, message: "Enter at least two characters." },
                })}
              />
            </Field>
            <div className="grid gap-5 md:grid-cols-2">
              <Field id="email" label="Email address" error={errors.email?.message}>
                <input
                  id="email"
                  type="email"
                  className={fieldClass}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  {...register("email", {
                    required: "Enter your email address.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address.",
                    },
                  })}
                />
              </Field>
              <Field id="whatsapp" label="WhatsApp number with country code" error={errors.whatsapp?.message}>
                <input
                  id="whatsapp"
                  type="tel"
                  inputMode="tel"
                  placeholder="+91 98765 43210"
                  className={fieldClass}
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.whatsapp)}
                  aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
                  {...register("whatsapp", {
                    required: "Enter a WhatsApp number with the country code.",
                    validate: (value) =>
                      /^\+[1-9]\d{7,14}$/.test(value.replace(/[\s()-]/g, "")) ||
                      "Start with + and the country code, then the number.",
                  })}
                />
              </Field>
            </div>
            <Field id="service" label="Interested service" error={errors.service?.message}>
              <select
                id="service"
                className={fieldClass}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "service-error" : undefined}
                {...register("service", { required: "Choose a service." })}
              >
                <option value="">Select a service</option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
            <div className="grid gap-5 md:grid-cols-2">
              <Field id="experience" label="Trading experience" error={errors.experience?.message}>
                <select
                  id="experience"
                  className={fieldClass}
                  aria-invalid={Boolean(errors.experience)}
                  {...register("experience", { required: "Choose your experience level." })}
                >
                  <option value="">Select experience</option>
                  {experienceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="capitalRange" label="Investment capital range" error={errors.capitalRange?.message}>
                <select
                  id="capitalRange"
                  className={fieldClass}
                  aria-invalid={Boolean(errors.capitalRange)}
                  {...register("capitalRange", { required: "Choose a capital range." })}
                >
                  <option value="">Select a range</option>
                  {capitalOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field id="message" label="Message" error={errors.message?.message}>
              <textarea
                id="message"
                rows={5}
                className={fieldClass}
                {...register("message", {
                  maxLength: { value: 1000, message: "Keep the message under 1,000 characters." },
                })}
              />
            </Field>
            <Button type="submit" disabled={isSubmitting || Boolean(status)} className="disabled:opacity-50">
              {isSubmitting ? "Sending" : "Send enquiry"}
            </Button>
            <p className="text-xs leading-relaxed text-muted">
              We reply using the details you provide. See the privacy policy for what this form collects.
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
