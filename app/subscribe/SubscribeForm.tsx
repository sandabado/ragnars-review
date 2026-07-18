"use client";

import { FormEvent, useState } from "react";

export function SubscribeForm() {
  const [complete, setComplete] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setComplete(true);
  }

  if (complete) {
    return <div className="form-confirmation" role="status"><span>Preview confirmed.</span><p>No email was sent. Ghost enrollment activates when the publication launches.</p></div>;
  }

  return (
    <form className="subscribe-form" onSubmit={submit}>
      <label htmlFor="subscriber-email">Email address</label>
      <div>
        <input id="subscriber-email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@domain.com" required />
        <button type="submit">Preview signup <span aria-hidden="true">→</span></button>
      </div>
      <p>Local preview only. This form does not create an account or store your email.</p>
    </form>
  );
}
