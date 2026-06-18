import type { ReactNode } from "react";

const baseField =
  "w-full rounded-xl border border-green-100 bg-white px-4 py-3 text-charcoal placeholder:text-muted/60 outline-none transition-all focus:border-green-400 focus:ring-4 focus:ring-green-500/10";

export function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  half,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  half?: boolean;
}) {
  return (
    <label className={`block ${half ? "" : "sm:col-span-2"}`}>
      <span className="mb-1.5 block text-sm font-semibold text-charcoal">
        {label}
        {required && <span className="text-orange-400"> *</span>}
      </span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className={baseField}
      />
    </label>
  );
}

export function TextArea({
  label,
  name,
  placeholder,
  required,
  rows = 5,
}: {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  rows?: number;
}) {
  return (
    <label className="block sm:col-span-2">
      <span className="mb-1.5 block text-sm font-semibold text-charcoal">
        {label}
        {required && <span className="text-orange-400"> *</span>}
      </span>
      <textarea
        name={name}
        rows={rows}
        placeholder={placeholder}
        required={required}
        className={`${baseField} resize-y`}
      />
    </label>
  );
}

export function Select({
  label,
  name,
  options,
  required,
  half,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
  half?: boolean;
}) {
  return (
    <label className={`block ${half ? "" : "sm:col-span-2"}`}>
      <span className="mb-1.5 block text-sm font-semibold text-charcoal">
        {label}
        {required && <span className="text-orange-400"> *</span>}
      </span>
      <select name={name} required={required} className={`${baseField} appearance-none`}>
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Hidden honeypot input for anti-spam (PRD FR-06). */
export function Honeypot() {
  return (
    <input
      type="text"
      name="_gotcha"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="absolute left-[-9999px] h-0 w-0 opacity-0"
    />
  );
}

export function FormShell({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>;
}
