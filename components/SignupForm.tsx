"use client";

import { useState } from "react";

interface SignupFormProps {
  kind: "affiliate" | "dealer";
}

export default function SignupForm({ kind }: SignupFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setLoading(true);
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...data }),
      });
      if (res.ok) setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="ok show">
        {kind === "affiliate" ? (
          <>
            <b>You&apos;re on the raft.</b> We&apos;ve got your details — your
            affiliate link lands in your inbox once the program goes live.
          </>
        ) : (
          <>
            <b>Application in.</b> We&apos;ll reach out with wholesale pricing
            and your rep setup.
          </>
        )}
      </div>
    );
  }

  if (kind === "affiliate") {
    return (
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="field">
          <label>Your name</label>
          <input name="name" required placeholder="Mallory Quackenbush" />
        </div>
        <div className="field">
          <label>Email</label>
          <input
            name="email"
            type="email"
            required
            placeholder="you@email.com"
          />
        </div>
        <div className="field">
          <label>Where you&apos;ll promote</label>
          <select name="channel" required defaultValue="">
            <option value="" disabled>
              Pick one
            </option>
            <option>Instagram / TikTok</option>
            <option>YouTube</option>
            <option>Blog / newsletter</option>
            <option>Community / forum</option>
            <option>Word of mouth</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Submitting…" : "Get my link"}
        </button>
      </form>
    );
  }

  return (
    <form className="signup-form" onSubmit={handleSubmit}>
      <div className="field">
        <label>Your name</label>
        <input name="name" required placeholder="Sales rep / manager" />
      </div>
      <div className="field">
        <label>Dealership</label>
        <input name="org" required placeholder="Business name" />
      </div>
      <div className="field">
        <label>Work email</label>
        <input
          name="email"
          type="email"
          required
          placeholder="you@dealership.com"
        />
      </div>
      <div className="field">
        <label>Your role</label>
        <select name="role" required defaultValue="">
          <option value="" disabled>
            Pick one
          </option>
          <option>Sales rep</option>
          <option>Sales manager</option>
          <option>Owner / buyer</option>
        </select>
      </div>
      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Submitting…" : "Apply to stock JOCK"}
      </button>
    </form>
  );
}
