"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "../Icons";

/**
 * Newsletter signup with double opt-in messaging (PRD FR-05).
 * `stacked` puts the input above a full-width button, for narrow cards.
 */
export function NewsletterForm({ stacked = false }: { stacked?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );
  const [msg, setMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, formType: "newsletter" }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setStatus("done");
        setMsg(json.message);
      } else {
        setStatus("error");
        setMsg(json.error || "Please try again.");
      }
    } catch {
      setStatus("error");
      setMsg("Network error. Please retry.");
    }
  }

  if (status === "done") {
    return (
      <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-4 text-sm text-green-50">
        <Icon.check className="h-5 w-5 shrink-0 text-orange-300" />
        {msg}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full">
      <div className={`flex flex-col gap-3 ${stacked ? "" : "sm:flex-row"}`}>
        <input type="text" name="_gotcha" tabIndex={-1} aria-hidden className="hidden" />
        <input
          type="email"
          name="email"
          required
          placeholder={stacked ? "Your email address" : "you@email.com"}
          aria-label="Email address"
          className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3.5 text-white placeholder:text-green-100/50 outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-300/30"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className={`shrink-0 rounded-full px-7 py-3.5 font-bold text-white transition-colors disabled:opacity-70 ${
            stacked
              ? "group flex items-center justify-between bg-orange-vivid hover:bg-orange-vivid-dark"
              : "bg-orange-400 hover:bg-orange-500"
          }`}
        >
          {status === "loading" ? "…" : "Subscribe"}
          {stacked && status !== "loading" && (
            <Icon.arrow className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          )}
        </button>
      </div>
      {status === "error" && (
        <p className="mt-2 text-sm text-orange-200">{msg}</p>
      )}
    </form>
  );
}
