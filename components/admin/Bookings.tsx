
"use client";

import { useState } from "react";
import type { BookingInquiry, BookingStatus } from "@/lib/cms-types";
import { updateBookingStatusAction } from "@/app/admin/actions";

type BookingsProps = {
  bookings: BookingInquiry[];
  onBookingUpdated: (booking: BookingInquiry) => void;
};

const statuses: BookingStatus[] = [
  "New",
  "Contacted",
  "Confirmed",
  "Completed",
  "Cancelled",
];

const statusStyles: Record<BookingStatus, string> = {
  New: "bg-blue-50 text-blue-700",
  Contacted: "bg-amber-50 text-amber-700",
  Confirmed: "bg-green-50 text-green-700",
  Completed: "bg-stone-100 text-stone-700",
  Cancelled: "bg-red-50 text-red-700",
};

function formatDate(value: string | null) {
  if (!value) return "Not specified";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatCreatedAt(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function Bookings({
  bookings,
  onBookingUpdated,
}: BookingsProps) {
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleStatusChange(
    booking: BookingInquiry,
    status: BookingStatus
  ) {
    if (status === booking.status) return;

    setUpdatingId(booking.id);
    setError(null);

    try {
      const updatedBooking = await updateBookingStatusAction(
        booking.id,
        status
      );

      onBookingUpdated(updatedBooking);
    } catch {
      setError(
        `Could not update the status for ${booking.fullName}. Please try again.`
      );
    } finally {
      setUpdatingId(null);
    }
  }

  if (bookings.length === 0) {
    return (
      <section className="rounded-2xl border border-[#e8e0d6] bg-white p-8 text-center">
        <h2 className="text-lg font-semibold text-[#302820]">
          No booking enquiries yet
        </h2>
        <p className="mt-2 text-sm text-[#756b60]">
          New enquiries submitted through your booking page will appear here.
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-[#302820]">
            Booking enquiries
          </h2>
          <p className="mt-1 text-sm text-[#756b60]">
            Review customer requests and manage their booking status.
          </p>
        </div>

        <span className="rounded-full bg-[#f2ece5] px-4 py-2 text-sm font-medium text-[#62452e]">
          {bookings.length} {bookings.length === 1 ? "enquiry" : "enquiries"}
        </span>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <div className="space-y-4">
        {bookings.map((booking) => {
          const phoneDigits = booking.phone.replace(/\D/g, "");

          return (
            <article
              key={booking.id}
              className="rounded-2xl border border-[#e8e0d6] bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-[#302820]">
                    {booking.fullName}
                  </h3>
                  <p className="mt-1 text-xs text-[#8a7e72]">
                    Received {formatCreatedAt(booking.createdAt)}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[booking.status]}`}
                >
                  {booking.status}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-[#8a7e72]">
                    Phone
                  </p>
                  <a
                    href={`tel:${booking.phone}`}
                    className="mt-1 inline-block text-sm font-medium text-[#62452e] hover:underline"
                  >
                    {booking.phone}
                  </a>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-[#8a7e72]">
                    Email
                  </p>
                  {booking.email ? (
                    <a
                      href={`mailto:${booking.email}`}
                      className="mt-1 inline-block break-all text-sm font-medium text-[#62452e] hover:underline"
                    >
                      {booking.email}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-[#756b60]">
                      Not provided
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-[#8a7e72]">
                    Service
                  </p>
                  <p className="mt-1 text-sm text-[#302820]">
                    {booking.serviceTitle}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-[#8a7e72]">
                    Event type
                  </p>
                  <p className="mt-1 text-sm text-[#302820]">
                    {booking.eventType || "Not specified"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-[#8a7e72]">
                    Event date
                  </p>
                  <p className="mt-1 text-sm text-[#302820]">
                    {formatDate(booking.eventDate)}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-[#8a7e72]">
                    Budget
                  </p>
                  <p className="mt-1 text-sm text-[#302820]">
                    {booking.budgetRange || "Not specified"}
                  </p>
                </div>

                <div className="sm:col-span-2 lg:col-span-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-[#8a7e72]">
                    Event location
                  </p>
                  <p className="mt-1 text-sm text-[#302820]">
                    {booking.eventLocation || "Not specified"}
                  </p>
                </div>

                {booking.message && (
                  <div className="sm:col-span-2 lg:col-span-3">
                    <p className="text-xs font-medium uppercase tracking-wide text-[#8a7e72]">
                      Additional requirements
                    </p>
                    <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-[#51473d]">
                      {booking.message}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-[#eee8e1] pt-4">
                <div className="flex flex-wrap gap-3">
                  {phoneDigits && (
                    <a
                      href={`https://wa.me/${phoneDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#62452e] hover:underline"
                    >
                      WhatsApp customer
                    </a>
                  )}

                  {booking.email && (
                    <a
                      href={`mailto:${booking.email}`}
                      className="text-sm font-medium text-[#62452e] hover:underline"
                    >
                      Send email
                    </a>
                  )}
                </div>

                <div className="w-full sm:w-auto">
                  <label
                    htmlFor={`booking-status-${booking.id}`}
                    className="mb-1 block text-xs font-medium text-[#756b60]"
                  >
                    Update booking status
                  </label>

                  <select
                    id={`booking-status-${booking.id}`}
                    value={booking.status}
                    disabled={updatingId === booking.id}
                    onChange={(event) =>
                      handleStatusChange(
                        booking,
                        event.target.value as BookingStatus
                      )
                    }
                    className="min-h-11 w-full rounded-xl border border-[#ded5ca] bg-white px-3 text-sm text-[#302820] outline-none focus:border-[#7a4e2a] disabled:cursor-wait disabled:opacity-60 sm:w-44"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>

                  {updatingId === booking.id && (
                    <p className="mt-1 text-xs text-[#756b60]" role="status">
                      Updating...
                    </p>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
