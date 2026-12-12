"use client";

import { ArrowUpRight, CheckCircle2, Loader2, Mail, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { SELECT_SERVICE_EVENT } from "@/lib/events";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsappIcon } from "@/components/ui/SocialIcons";

type Fields = { name: string; email: string; whatsapp: string; service: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", email: "", whatsapp: "", service: "", message: "" };
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please tell us your name.";
  if (!f.email.trim()) e.email = "Please add your email so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))
    e.email = "That email doesn't look right.";
  if (f.whatsapp.trim() && !/^\+?[\d\s()-]{7,18}$/.test(f.whatsapp.trim()))
    e.whatsapp = "Use digits only, for example +94 77 123 4567.";
  if (!f.service) e.service = "Please choose the service you need.";
  if (!f.message.trim()) e.message = "Please tell us a little about your project.";
  else if (f.message.trim().length < 10) e.message = "A few more words would help us understand.";
  return e;
}

export function Contact() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // The service panel can preselect a service
  useEffect(() => {
    const onSelect = (e: Event) => {
      const title = (e as CustomEvent<string>).detail;
      setFields((f) => ({ ...f, service: title }));
      setErrors((er) => ({ ...er, service: undefined }));
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  function onChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    const next = { ...fields, [name]: value };
    setFields(next);
    if (touched[name as keyof Fields]) setErrors(validate(next));
  }

  function onBlur(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const name = e.target.name as keyof Fields;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(fields)[name] }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    setTouched({ name: true, email: true, whatsapp: true, service: true, message: true });
    const firstError = Object.keys(found)[0];
    if (firstError) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }

    const honeypot = (formRef.current?.elements.namedItem("botcheck") as HTMLInputElement | null)
      ?.checked;
    if (honeypot) return;

    setStatus("sending");
    setServerError("");

    try {
      if (!WEB3FORMS_KEY) {
        if (process.env.NODE_ENV === "development") {
          // No key yet: pretend it worked so the flow can be tested locally.
          console.warn("NEXT_PUBLIC_WEB3FORMS_KEY is not set. The enquiry was not sent.", fields);
          await new Promise((r) => setTimeout(r, 800));
          setStatus("sent");
          return;
        }
        throw new Error("not-configured");
      }

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New enquiry from ${fields.name}: ${fields.service}`,
          from_name: `${site.name} website`,
          ...fields,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "failed");
      setStatus("sent");
    } catch {
      setStatus("error");
      setServerError(
        `Something went wrong sending your message. Please email us at ${site.email} or try again.`,
      );
    }
  }

  function reset() {
    setFields(EMPTY);
    setErrors({});
    setTouched({});
    setStatus("idle");
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-pad relative overflow-hidden"
    >
      <div className="glow-gold pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] opacity-70" />
      <div className="container-site relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <p className="eyebrow text-gold">Contact</p>
          <SplitTextReveal id="contact-title" className="display text-fg mt-4 text-5xl md:text-7xl">
            Tell us what you want to build.
          </SplitTextReveal>
          <Reveal>
            <p className="text-muted mt-6 max-w-md text-lg">
              Share a few details and we will reply within one working day with next steps and a
              rough estimate.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-4">
              <DirectLine
                icon={<Mail className="h-5 w-5" />}
                label="Email"
                href={`mailto:${site.email}`}
                value={site.email}
              />
              <DirectLine
                icon={<WhatsappIcon className="h-5 w-5" />}
                label="WhatsApp"
                href={site.whatsapp.link}
                value={site.whatsapp.display}
              />
              <DirectLine
                icon={<MapPin className="h-5 w-5" />}
                label="Based in"
                value={site.location}
              />
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="border-line bg-surface relative rounded-[24px] border p-6 md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  ref={successRef}
                  tabIndex={-1}
                  role="status"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[480px] flex-col items-start justify-center outline-none"
                >
                  <CheckCircle2 className="text-gold h-12 w-12" />
                  <h3 className="display text-fg mt-6 text-4xl">
                    Thank you, {fields.name.split(" ")[0] || "friend"}.
                  </h3>
                  <p className="text-muted mt-3 max-w-sm">
                    Your message is with us. We will get back to you at{" "}
                    {fields.email || "your email"} within one working day.
                  </p>
                  <Button variant="outline" className="mt-8" onClick={reset}>
                    Send another message
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="grid gap-5"
                  aria-label="Project enquiry"
                >
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="Name" name="name" error={errors.name}>
                      {(p) => (
                        <input
                          {...p}
                          type="text"
                          autoComplete="name"
                          value={fields.name}
                          onChange={onChange}
                          onBlur={onBlur}
                        />
                      )}
                    </Field>
                    <Field label="Email" name="email" error={errors.email}>
                      {(p) => (
                        <input
                          {...p}
                          type="email"
                          autoComplete="email"
                          value={fields.email}
                          onChange={onChange}
                          onBlur={onBlur}
                        />
                      )}
                    </Field>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="WhatsApp number" name="whatsapp" optional error={errors.whatsapp}>
                      {(p) => (
                        <input
                          {...p}
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          placeholder="+94"
                          value={fields.whatsapp}
                          onChange={onChange}
                          onBlur={onBlur}
                        />
                      )}
                    </Field>
                    <Field label="Service needed" name="service" error={errors.service}>
                      {(p) => (
                        <select {...p} value={fields.service} onChange={onChange} onBlur={onBlur}>
                          <option value="" disabled>
                            Choose a service
                          </option>
                          {services.map((s) => (
                            <option key={s.slug} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      )}
                    </Field>
                  </div>
                  <Field label="Message" name="message" error={errors.message}>
                    {(p) => (
                      <textarea
                        {...p}
                        rows={5}
                        placeholder="What do you need, and by when?"
                        value={fields.message}
                        onChange={onChange}
                        onBlur={onBlur}
                      />
                    )}
                  </Field>

                  {status === "error" && (
                    <p
                      role="alert"
                      className="text-fg rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm"
                    >
                      {serverError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="mt-2 w-full md:w-auto md:justify-self-start"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" /> Sending
                      </>
                    ) : (
                      <>
                        Send enquiry <ArrowUpRight className="h-5 w-5" />
                      </>
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-xl border bg-bg/60 px-4 py-3 text-fg placeholder:text-muted/60 transition-colors focus:border-gold focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

function Field({
  label,
  name,
  error,
  optional,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  optional?: boolean;
  children: (props: {
    id: string;
    name: string;
    className: string;
    "aria-invalid": boolean;
    "aria-describedby"?: string;
    required?: boolean;
  }) => ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div>
      <label
        htmlFor={id}
        className="text-fg mb-2 flex items-baseline justify-between text-sm font-medium"
      >
        {label}
        {optional && <span className="text-muted text-xs font-normal">Optional</span>}
      </label>
      {children({
        id,
        name,
        className: `${inputClass} ${error ? "border-red-500/70" : "border-line"}`,
        "aria-invalid": !!error,
        "aria-describedby": error ? errorId : undefined,
        required: !optional,
      })}
      {error && (
        <p id={errorId} className="light:text-red-700 mt-2 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

function DirectLine({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <>
      <span className="border-line text-gold grid h-12 w-12 shrink-0 place-items-center rounded-full border">
        {icon}
      </span>
      <span>
        <span className="eyebrow text-muted block">{label}</span>
        <span className="text-fg text-lg">{value}</span>
      </span>
    </>
  );
  return (
    <li>
      {href ? (
        <a
          href={href}
          className="hover:text-gold flex items-center gap-4 transition-colors"
          {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {inner}
        </a>
      ) : (
        <div className="flex items-center gap-4">{inner}</div>
      )}
    </li>
  );
}
