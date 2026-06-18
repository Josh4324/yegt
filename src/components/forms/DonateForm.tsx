"use client";

import { useState } from "react";
import { Form } from "./Form";
import { Field, Honeypot } from "./fields";

const presets = ["10", "25", "50", "100", "250"];

export function DonateForm() {
  const [frequency, setFrequency] = useState<"one-time" | "monthly">("one-time");
  const [amount, setAmount] = useState("50");
  const [currency, setCurrency] = useState("USD");

  const symbol = currency === "USD" ? "$" : currency === "NGN" ? "₦" : "£";

  return (
    <div className="rounded-3xl border border-green-100 bg-white p-7 shadow-sm sm:p-9">
      {/* Frequency toggle */}
      <div className="grid grid-cols-2 gap-2 rounded-full bg-green-50 p-1.5">
        {(["one-time", "monthly"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFrequency(f)}
            className={`rounded-full py-2.5 text-sm font-bold capitalize transition-colors ${
              frequency === f
                ? "bg-green-500 text-white shadow"
                : "text-green-700"
            }`}
          >
            {f === "one-time" ? "One-time" : "Monthly"}
          </button>
        ))}
      </div>

      {/* Currency */}
      <div className="mt-5 flex gap-2">
        {["USD", "NGN", "GBP"].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCurrency(c)}
            className={`flex-1 rounded-xl border py-2 text-sm font-semibold transition-colors ${
              currency === c
                ? "border-green-400 bg-green-50 text-green-700"
                : "border-green-100 text-muted"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Amount presets */}
      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setAmount(p)}
            className={`rounded-xl border py-3 font-bold transition-all ${
              amount === p
                ? "border-orange-400 bg-orange-400 text-white"
                : "border-green-100 text-charcoal hover:border-orange-200"
            }`}
          >
            {symbol}
            {p}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-sm font-semibold text-charcoal">
          Custom amount
        </label>
        <div className="flex items-center rounded-xl border border-green-100 px-4 focus-within:border-green-400 focus-within:ring-4 focus-within:ring-green-500/10">
          <span className="text-lg font-bold text-muted">{symbol}</span>
          <input
            type="number"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-transparent px-2 py-3 text-charcoal outline-none"
          />
        </div>
      </div>

      <div className="mt-6">
        <Form
          formType="donate"
          submitLabel={`Donate ${symbol}${amount || "0"}${
            frequency === "monthly" ? " / month" : ""
          }`}
          variant="accent"
        >
          <Honeypot />
          <input type="hidden" name="amount" value={amount} />
          <input type="hidden" name="currency" value={currency} />
          <input type="hidden" name="frequency" value={frequency} />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Full name" name="fullName" placeholder="Your name" half />
            <Field label="Email" name="email" type="email" placeholder="you@email.com" required half />
          </div>
        </Form>
      </div>

      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted">
        🔒 Secure payment via Paystack, Flutterwave & Stripe. No card data is
        stored on this site.
      </p>
    </div>
  );
}
