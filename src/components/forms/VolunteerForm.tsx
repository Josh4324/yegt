"use client";

import { Form } from "./Form";
import { Field, Select, TextArea, Honeypot, FormShell } from "./fields";

const roles = [
  "Events & Logistics",
  "Content & Communications",
  "Community Mobilisation",
  "Research & Policy",
  "Tech & Digital",
  "Mentorship",
  "Wherever I'm needed",
];

export function VolunteerForm() {
  return (
    <Form formType="volunteer" submitLabel="Apply to volunteer" variant="accent">
      <Honeypot />
      <FormShell>
        <Field label="Full name" name="fullName" placeholder="Your name" required half />
        <Field label="Email" name="email" type="email" placeholder="you@email.com" required half />
        <Field label="Phone (optional)" name="phone" type="tel" half />
        <Select label="Preferred role" name="role" options={roles} required half />
        <Field label="Location" name="location" placeholder="City, Country" half />
        <Field label="Availability" name="availability" placeholder="e.g. weekends, 5 hrs/week" half />
        <TextArea
          label="What skills or experience would you bring?"
          name="skills"
          placeholder="Tell us how you'd like to contribute…"
          rows={4}
        />
      </FormShell>
    </Form>
  );
}
