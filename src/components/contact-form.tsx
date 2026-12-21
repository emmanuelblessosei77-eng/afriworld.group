"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/lib/services";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const details = [
      `Name: ${formData.get("name")}`,
      `Company: ${formData.get("company") || "Not provided"}`,
      `Country: ${formData.get("country")}`,
      `Service: ${formData.get("service") || "Not selected"}`,
      "",
      String(formData.get("message") || ""),
    ].join("\n");
    const subject = encodeURIComponent(`GATAG enquiry — ${formData.get("name")}`);
    window.location.href = `mailto:babeprince88@gmail.com?subject=${subject}&body=${encodeURIComponent(details)}`;
    setSent(true);
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Your name *</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>Company</span>
          <input name="company" autoComplete="organization" />
        </label>
        <label>
          <span>Country *</span>
          <input name="country" autoComplete="country-name" required />
        </label>
        <label>
          <span>Service of interest</span>
          <select name="service" defaultValue="">
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </label>
        <label className="form-full">
          <span>How can we help? *</span>
          <textarea name="message" rows={5} required />
        </label>
      </div>
      <div className="form-submit-row">
        <button className="btn button button-dark" type="submit">
          Prepare your enquiry <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        <p>Opens your email app with your message ready to send.</p>
      </div>
      {sent && (
        <p className="form-success" role="status">
          <Check size={16} aria-hidden="true" />
          Your email app should open with the enquiry details.
        </p>
      )}
    </form>
  );
}
