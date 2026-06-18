"use client";

import { Form } from "./Form";
import { Field, Select, TextArea, Honeypot, FormShell } from "./fields";

const types = [
  "NGO / Civil Society",
  "Government Agency",
  "Donor / Foundation",
  "Corporate / CSR",
  "Embassy / International Body",
  "Academic / Research",
];

export function PartnerForm() {
  return (
    <Form formType="partner" submitLabel="Submit partnership inquiry">
      <Honeypot />
      <FormShell>
        <Field label="Organization" name="organization" placeholder="Organization name" required half />
        <Select label="Organization type" name="orgType" options={types} half />
        <Field label="Contact name" name="contactName" placeholder="Full name" required half />
        <Field label="Email" name="email" type="email" placeholder="you@org.com" required half />
        <Field label="Phone (optional)" name="phone" type="tel" half />
        <Field label="Country / Region" name="country" half />
        <TextArea
          label="How would you like to partner with us?"
          name="message"
          placeholder="Describe the partnership opportunity, focus areas and scope…"
        />
      </FormShell>
    </Form>
  );
}
