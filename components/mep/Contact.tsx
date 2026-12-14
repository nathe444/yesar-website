"use client";

import { useState, type FormEvent } from "react";
import { mepContactDetails } from "@/lib/mep";

const fields = [
  { name: "name", label: "FULL NAME", autoComplete: "name", type: "text" },
  { name: "phone", label: "PHONE NUMBER", autoComplete: "tel", type: "tel" },
  { name: "email", label: "EMAIL ADDRESS", autoComplete: "email", type: "email" },
  { name: "service", label: "SERVICE NEEDED", autoComplete: "off", type: "text" },
] as const;

export function MepContact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const missing = ["name", "email", "details"].some(
      (key) => String(data.get(key) ?? "").trim() === "",
    );
    if (missing) {
      setSent(false);
      setError("Add your name, email, and project details.");
      return;
    }
    setError("");
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <section id="contact" className="mep-contact">
      <div className="mep-contact-copy">
        <div className="mep-contact-intro">
          <div className="mep-contact-heading">
            <p className="mep-kicker">G E T I N T O U C H</p>
            <h2 className="mep-h2 mep-h2-tight">Request a quote or site visit</h2>
          </div>
          <p className="mep-body mep-contact-blurb">
            Tell us about your building&apos;s MEP needs and we&apos;ll follow up
            within one business day to schedule a site assessment.
          </p>
        </div>
        <ul className="mep-contact-details">
          {mepContactDetails.map((detail) => (
            <li key={detail}>
              <img src="/mep/a48ba5e9a2f70a4b.svg" alt="" width={22} height={22} />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
      <form className="mep-form" onSubmit={onSubmit} noValidate>
        <div className="mep-form-fields">
          <div className="mep-form-row">
            {fields.slice(0, 2).map((field) => (
              <label key={field.name} className="mep-field">
                <span>{field.label}</span>
                <input
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                />
              </label>
            ))}
          </div>
          <div className="mep-form-row">
            {fields.slice(2).map((field) => (
              <label key={field.name} className="mep-field">
                <span>{field.label}</span>
                <input
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                />
              </label>
            ))}
          </div>
          <label className="mep-field">
            <span>PROJECT DETAILS</span>
            <textarea name="details" />
          </label>
        </div>
        <button type="submit" className="mep-submit">
          SUBMIT REQUEST
        </button>
        {error ? (
          <p className="mep-form-note" role="alert">
            {error}
          </p>
        ) : null}
        {sent ? (
          <p className="mep-form-note" role="status">
            Request received. Our MEP engineering team will be in touch within one business day.
          </p>
        ) : null}
      </form>
    </section>
  );
}
