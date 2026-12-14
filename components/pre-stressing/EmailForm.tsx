"use client";

import { useState, type FormEvent } from "react";

export function PreStressingEmailForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setStatus("Enter a valid email address.");
      return;
    }
    setStatus("Thanks — our engineering team will reach out shortly.");
    setEmail("");
  }

  return (
    <div className="ps-email-wrap">
      <form className="ps-email-form" onSubmit={onSubmit} noValidate>
        <input
          type="email"
          name="email"
          autoComplete="email"
          aria-label="Enter your email address"
          placeholder="Enter your email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <button type="submit">SEND</button>
      </form>
      {status ? (
        <p className="ps-email-note" role="status">
          {status}
        </p>
      ) : null}
    </div>
  );
}
