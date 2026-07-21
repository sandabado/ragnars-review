"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function LoginForm({ returnTo, configured }: { returnTo: string; configured: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [state, setState] = useState<"idle" | "submitting" | "error">("idle");
  const [message, setMessage] = useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const client = createSupabaseBrowserClient();
    if (!client) { setState("error"); setMessage("Supabase is not configured on this environment."); return; }
    setState("submitting"); setMessage("");
    const { error } = await client.auth.signInWithPassword({ email, password });
    if (error) { setState("error"); setMessage("The email or password was not accepted."); return; }
    router.replace(returnTo); router.refresh();
  };

  if (!configured) {
    return <div className="login-unconfigured"><strong>The newsroom is in local preview.</strong><p>Add the confirmed project’s publishable key to activate authentication. No credentials have been sent.</p><button type="button" onClick={() => router.push("/dashboard")}>Enter preview →</button></div>;
  }

  return (
    <form className="login-form" onSubmit={submit}>
      <label><span>Email</span><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
      <label><span>Password</span><input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
      {message && <p role="alert">{message}</p>}
      <button type="submit" disabled={state === "submitting"}>{state === "submitting" ? "Opening the desk…" : "Enter the newsroom"}<span>→</span></button>
    </form>
  );
}
