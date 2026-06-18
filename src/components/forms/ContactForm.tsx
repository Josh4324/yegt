"use client";

import { Form } from "./Form";
import { Field, Select, TextArea, Honeypot, FormShell } from "./fields";

const inquiryTypes = [
  "General Inquiry",
  "Membership",
  "Partnership",
  "Media / Press",
  "Volunteering",
  "Donations",
];

export function ContactForm() {
  return (
    <Form formType="contact" submitLabel="Send message">
      <Honeypot />
      <FormShell>
        <Field label="Name" name="name" placeholder="Your name" required half />
        <Field label="Email" name="email" type="email" placeholder="you@email.com" required half />
        <Select label="Inquiry type" name="inquiryType" options={inquiryTypes} half />
        <Field label="Subject" name="subject" placeholder="How can we help?" half />
        <TextArea
          label="Message"
          name="message"
          placeholder="Write your message…"
          required
        />
      </FormShell>
    </Form>
  );
}
