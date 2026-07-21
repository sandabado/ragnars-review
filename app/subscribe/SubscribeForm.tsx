"use client";

import { FormEvent, useState } from "react";

export function SubscribeForm() {
  const [state, setState] = useState<"idle" | "submitting" | "complete" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setState("submitting"); setMessage("");
    const response = await fetch("/api/subscribers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), website: form.get("website") }),
    });
    const payload = await response.json().catch(() => null) as { error?: string } | null;
    if (!response.ok) {
      setState("error");
      setMessage(payload?.error ?? "Enrollment is not available yet.");
      return;
    }
    setState("complete");
  }

  if (state === "complete") {
    return <div className="form-confirmation" role="status"><span>Signal received.</span><p>Check your inbox when confirmation delivery is commissioned. Your address remains pending until then.</p></div>;
  }

  return (
    <form className="subscribe-form" onSubmit={submit}>
      <label htmlFor="subscriber-email">Email address</label>
      <div>
        <input id="subscriber-email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@domain.com" required />
        <input className="signup-honeypot" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button type="submit" disabled={state === "submitting"}>{state === "submitting" ? "Opening…" : "Join dispatch"} <span aria-hidden="true">→</span></button>
      </div>
      <p>{state === "error" ? message : "No advertising profile. No sale of reader data. Unsubscribe at any time."}</p>
    </form>
  );
}
