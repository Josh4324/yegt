"use client";

import { useEffect, useState } from "react";

const KEY = "yegt-cookie-consent";

/** GDPR-compliant cookie consent banner with granular controls (PRD FR-17). */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(true);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const save = (choice: { necessary: boolean; analytics: boolean }) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...choice, ts: Date.now() }));
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-md">
      <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-2xl shadow-green-900/15">
        <p className="font-bold text-charcoal">We value your privacy 🍪</p>
        <p className="mt-1.5 text-sm text-muted">
          We use cookies to improve your experience and understand how the site
          is used, in line with the NDPA and GDPR. You choose what to allow.
        </p>

        {showPrefs && (
          <div className="mt-4 space-y-2.5 border-t border-green-50 pt-4">
            <label className="flex items-center justify-between text-sm">
              <span className="font-medium text-charcoal">
                Strictly necessary
              </span>
              <input
                type="checkbox"
                checked
                disabled
                className="h-4 w-4 accent-green-500"
              />
            </label>
            <label className="flex items-center justify-between text-sm">
              <span className="font-medium text-charcoal">Analytics</span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="h-4 w-4 accent-green-500"
              />
            </label>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => save({ necessary: true, analytics: true })}
            className="flex-1 rounded-full bg-green-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-600"
          >
            Accept all
          </button>
          {showPrefs ? (
            <button
              type="button"
              onClick={() => save({ necessary: true, analytics })}
              className="flex-1 rounded-full border border-green-200 px-4 py-2.5 text-sm font-bold text-green-700 hover:bg-green-50"
            >
              Save choices
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowPrefs(true)}
              className="flex-1 rounded-full border border-green-200 px-4 py-2.5 text-sm font-bold text-green-700 hover:bg-green-50"
            >
              Customise
            </button>
          )}
          <button
            type="button"
            onClick={() => save({ necessary: true, analytics: false })}
            className="rounded-full px-4 py-2.5 text-sm font-bold text-muted hover:text-charcoal"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}
