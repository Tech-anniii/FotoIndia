
"use client";

import { useState, type FormEvent } from "react";
import { submitBookingInquiryAction } from "@/app/admin/actions";
import type { Service } from "@/lib/cms-types";
import { ArrowRight } from "lucide-react";

type BookingFormProps = {
  services: Service[];
  selectedServiceId?: string;
};

const inputClass =
  "mt-2 min-h-12 w-full rounded-xl border border-[var(--control-border)] bg-white px-4 py-3 text-sm text-[#1d1a17] outline-none transition focus:border-[#7a4e2a]";

const labelClass = "block text-sm font-medium text-[#302820]";

export default function BookingForm({
  services,
  selectedServiceId = "",
}: BookingFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitting(true);
    setError("");
    setSuccess(false);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const serviceId = String(formData.get("serviceId") ?? "");
    const selectedService = services.find(
      (service) => service.id === serviceId,
    );

    if (!selectedService) {
      setError("Please select a valid service.");
      setSubmitting(false);
      return;
    }

    try {
      await submitBookingInquiryAction({
        fullName: String(formData.get("fullName") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        email: String(formData.get("email") ?? ""),
        serviceId,
        serviceTitle: selectedService.title,
        eventType: String(formData.get("eventType") ?? ""),
        eventDate: String(formData.get("eventDate") ?? ""),
        eventLocation: String(formData.get("eventLocation") ?? ""),
        budgetRange: String(formData.get("budgetRange") ?? ""),
        message: String(formData.get("message") ?? ""),
      });

      form.reset();
      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "We couldn't submit your enquiry. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          Full name <span aria-hidden="true">*</span>
          <input
            name="fullName"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            placeholder="Your full name"
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          Phone number <span aria-hidden="true">*</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            minLength={7}
            maxLength={20}
            placeholder="+91 98765 43210"
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder="you@example.com"
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          Photography service <span aria-hidden="true">*</span>
          <select
            name="serviceId"
            required
            defaultValue={selectedServiceId}
            className={inputClass}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title}
              </option>
            ))}
          </select>
        </label>

        <label className={labelClass}>
          Event type
          <input
            name="eventType"
            type="text"
            maxLength={100}
            placeholder="Wedding, birthday, corporate event..."
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          Event date
          <input
            name="eventDate"
            type="date"
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          Event location
          <input
            name="eventLocation"
            type="text"
            maxLength={250}
            placeholder="City or event venue"
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          Approximate budget
          <select
            name="budgetRange"
            defaultValue=""
            className={inputClass}
          >
            <option value="">Select a budget</option>
            <option value="Below ₹10,000">Below ₹10,000</option>
            <option value="₹10,000 – ₹25,000">₹10,000 – ₹25,000</option>
            <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
            <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
            <option value="Above ₹1,00,000">Above ₹1,00,000</option>
            <option value="Not decided yet">Not decided yet</option>
          </select>
        </label>
      </div>

      <label className={labelClass}>
        Tell us more about your requirements
        <textarea
          name="message"
          rows={5}
          maxLength={3000}
          placeholder="Share any details that will help us understand your event..."
          className={`${inputClass} resize-y`}
        />
      </label>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {success && (
        <p
          role="status"
          className="rounded-xl bg-green-50 p-4 text-sm text-green-800"
        >
          Thank you! Your enquiry has been submitted successfully. Our team
          will contact you soon.
        </p>
      )}

      <button
        type="submit"
        disabled={submitting || services.length === 0}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#211a15] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#7a4e2a] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {submitting ? "Submitting..." : <>Submit Enquiry <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" strokeWidth={1.75} /></>}
      </button>

      <p className="text-xs leading-6 text-[#5f5951]">
        By submitting this form, you agree that FotoIndia may contact you
        about your enquiry.
      </p>
    </form>
  );
}
