"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Icon } from "../Icons";

type Status = "idle" | "loading" | "success" | "error";

/**
 * Client form wrapper: serialises fields, posts to /api/submit, and renders
 * loading / success / error states with accessible live regions.
 */
export function Form({
  formType,
  submitLabel = "Submit",
  children,
  variant = "primary",
}: {
  formType: string;
  submitLabel?: string;
  children: ReactNode;
  variant?: "primary" | "accent";
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, formType }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setStatus("success");
        setMessage(json.message || "Submitted successfully.");
        form.reset();
      } else {
        setStatus("error");
        setMessage(json.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and retry.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-2xl border border-green-100 bg-green-50 p-10 text-center"
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-green-500 text-white">
          <Icon.check className="h-7 w-7" />
        </span>
        <h3 className="mt-4 text-xl font-bold text-green-700">Success!</h3>
        <p className="mt-2 max-w-sm text-muted">{message}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-semibold text-green-600 hover:underline"
        >
          Submit another response
        </button>
      </div>
    );
  }

  const btnColor =
    variant === "accent"
      ? "bg-orange-400 hover:bg-orange-500 shadow-orange-400/25"
      : "bg-green-500 hover:bg-green-600 shadow-green-500/20";

  return (
    <form onSubmit={handleSubmit} noValidate className="relative">
      {children}
      {status === "error" && (
        <p role="alert" className="mt-4 rounded-lg bg-orange-50 px-4 py-3 text-sm font-medium text-orange-600">
          {message}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 font-bold text-white shadow-lg transition-all disabled:opacity-70 sm:w-auto ${btnColor}`}
      >
        {status === "loading" ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Sending…
          </>
        ) : (
          <>
            {submitLabel}
            <Icon.arrow className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
