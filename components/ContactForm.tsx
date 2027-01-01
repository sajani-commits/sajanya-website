"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { Icon } from "./icons";
import styles from "./ContactForm.module.css";

type Field = {
  name: "name" | "email" | "company" | "phone" | "message";
  label: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  maxLength: number;
  optional?: boolean;
};

const steps: { title: string; fields: Field[] }[] = [
  {
    title: "Your details",
    fields: [
      { name: "name", label: "Full name", autoComplete: "name", maxLength: 100 },
      { name: "email", label: "Email address", type: "email", autoComplete: "email", maxLength: 254 },
    ],
  },
  {
    title: "Your company",
    fields: [
      { name: "company", label: "Company", autoComplete: "organization", maxLength: 120, optional: true },
      { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", maxLength: 30, optional: true },
    ],
  },
  { title: "Your message", fields: [{ name: "message", label: "How can I help?", maxLength: 3000 }] },
];

const empty = { name: "", email: "", company: "", phone: "", message: "", website: "" };
const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"editing" | "sending" | "sent">("editing");
  const [error, setError] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);

  const current = steps[step] ?? steps[0]!;
  const isLast = step === steps.length - 1;

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    if (status === "sent") confirmation.current?.focus({ preventScroll: true });
    else form.current?.querySelector<HTMLElement>("[data-field]")?.focus({ preventScroll: true });
  }, [step, status]);

  function goTo(next: number) {
    moveFocus.current = true;
    setError("");
    setStep(next);
  }

  function currentStepIsValid() {
    const inputs = form.current?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[data-field]") ?? [];
    for (const input of inputs) {
      if (input.required && !input.value.trim()) setError("Please fill this in to continue.");
      else if (!input.checkValidity()) setError("Please enter a valid email.");
      else continue;
      input.focus();
      return false;
    }
    return true;
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (status === "sending" || !currentStepIsValid()) return;
    if (!isLast) return goTo(step + 1);

    if (!formspreeId) {
      setError("Form ID is missing. Set NEXT_PUBLIC_FORMSPREE_ID in .env.local.");
      return;
    }

    setError("");
    setStatus("sending");
    try {
      const payload = {
        name: values.name,
        email: values.email,
        company: values.company,
        phone: values.phone,
        message: values.message,
        _gotcha: values.website,
      };
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        moveFocus.current = true;
        setStatus("sent");
        return;
      }
      const result: { error?: string; errors?: { field?: string; message?: string }[] } = await response
        .json()
        .catch(() => ({}));
      const fieldError = result.errors?.[0]?.field;
      const stepWithError = steps.findIndex(({ fields }) => fields.some((field) => field.name === fieldError));
      if (stepWithError >= 0) setStep(stepWithError);
      setError(result.error ?? result.errors?.[0]?.message ?? `Please email me at ${site.email} instead.`);
    } catch {
      setError(`No connection. Please try again or email ${site.email}.`);
    }
    setStatus("editing");
  }

  function reset() {
    moveFocus.current = true;
    setValues(empty);
    setStep(0);
    setStatus("editing");
  }

  if (status === "sent") {
    return (
      <div className={`${styles.card} ${styles.sent}`} role="status" tabIndex={-1} ref={confirmation}>
        <Icon name="check" />
        <h3>Thank you.</h3>
        <p>We received your response.</p>
        <button type="button" onClick={reset}>
          Write another
        </button>
      </div>
    );
  }

  return (
    <form className={styles.card} onSubmit={submit} ref={form} noValidate aria-label="Contact form">
      <p className={styles.heading}>
        <strong>{current.title}</strong>
        <span>
          Step {step + 1} of {steps.length}
        </span>
      </p>
      <p className={styles.progress} aria-hidden="true">
        {steps.map(({ title }, index) => (
          <span key={title} className={index <= step ? styles.done : undefined} />
        ))}
      </p>

      <label className="visually-hidden" aria-hidden="true">
        Website
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => setValues({ ...values, website: event.target.value })}
        />
      </label>

      <div className={styles.fields} key={step}>
        {current.fields.map(({ name, label, type = "text", optional, ...rest }) => {
          const props = {
            ...rest,
            name,
            value: values[name],
            required: !optional,
            "data-field": true,
            onChange: (event: { target: { value: string } }) => setValues({ ...values, [name]: event.target.value }),
          };
          return (
            <label key={name}>
              <span>
                {label} {optional && <small>Optional</small>}
              </span>
              {name === "message" ? <textarea rows={4} {...props} /> : <input type={type} {...props} />}
            </label>
          );
        })}
      </div>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.buttons}>
        {step > 0 ? (
          <button type="button" className={styles.back} onClick={() => goTo(step - 1)}>
            ← Back
          </button>
        ) : (
          <span className={styles.promise}>{site.replyPromise}</span>
        )}
        <button type="submit" className={styles.next} disabled={status === "sending"}>
          {!isLast && "Continue →"}
          {isLast && (status === "sending" ? "Sending…" : "Send message")}
        </button>
      </div>
    </form>
  );
}