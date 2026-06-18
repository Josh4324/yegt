"use client";

import { Form } from "./Form";
import { Field, Select, TextArea, Honeypot, FormShell } from "./fields";

const countries = [
  "Nigeria",
  "Kenya",
  "Ghana",
  "South Africa",
  "Uganda",
  "Rwanda",
  "Tanzania",
  "Ethiopia",
  "Egypt",
  "Senegal",
  "Other / Diaspora",
];

export function MembershipForm() {
  return (
    <Form formType="membership" submitLabel="Join the Movement" variant="accent">
      <Honeypot />
      <FormShell>
        <Field label="Full name" name="fullName" placeholder="Amara Okafor" required half />
        <Field label="Email address" name="email" type="email" placeholder="you@email.com" required half />
        <Field label="Phone (optional)" name="phone" type="tel" placeholder="+234 ..." half />
        <Select label="Country" name="country" options={countries} required half />
        <Field label="Age" name="age" type="number" placeholder="18 – 35" half />
        <Field label="Occupation / Field" name="occupation" placeholder="Student, professional…" half />
        <TextArea
          label="Why do you want to join? (optional)"
          name="motivation"
          placeholder="Tell us what drives you to be part of the movement…"
          rows={4}
        />
      </FormShell>
    </Form>
  );
}
