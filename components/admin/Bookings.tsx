"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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

const BOOKINGS_PER_PAGE = 10;

export default function Bookings({
  bookings,
  onBookingUpdated,
}: BookingsProps) {
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = Array.from(
    new Set(bookings.map((booking) => booking.serviceTitle).filter(Boolean)),
  ).sort();

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      !normalizedSearch ||
      booking.fullName.toLowerCase().includes(normalizedSearch) ||
      (booking.email ?? "").toLowerCase().includes(normalizedSearch) ||
      booking.phone.toLowerCase().includes(normalizedSearch);

    const matchesDate =
      !dateFilter || booking.eventDate?.slice(0, 10) === dateFilter;

    const matchesCategory =
      categoryFilter === "all" || booking.serviceTitle === categoryFilter;

    return matchesSearch && matchesDate && matchesCategory;
  });

  const totalPages = Math.ceil(filteredBookings.length / BOOKINGS_PER_PAGE);

  const startIndex = (currentPage - 1) * BOOKINGS_PER_PAGE;

  const paginatedBookings = filteredBookings.slice(
    startIndex,
    startIndex + BOOKINGS_PER_PAGE,
  );

  async function handleStatusChange(
    booking: BookingInquiry,
    status: BookingStatus,
  ) {
    if (status === booking.status) return;

    setUpdatingId(booking.id);
    setError(null);

    try {
      const updatedBooking = await updateBookingStatusAction(
        booking.id,
        status,
      );

      onBookingUpdated(updatedBooking);
    } catch {
      setError(
        `Could not update the status for ${booking.fullName}. Please try again.`,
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

      <div className="grid gap-3 rounded-2xl border border-[#e8e0d6] bg-white p-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-1">
          <label
            htmlFor="booking-search"
            className="mb-1.5 block text-xs font-medium text-[#756b60]"
          >
            Search bookings
          </label>
          <input
            id="booking-search"
            type="search"
            value={searchTerm}
            onChange={(event) => {
              setSearchTerm(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search name, email or phone..."
            className="min-h-11 w-full rounded-xl border border-[#ded5ca] bg-white px-3 text-sm text-[#302820] outline-none placeholder:text-[#a69a8d] focus:border-[#7a4e2a]"
          />
        </div>

        <div>
          <label
            htmlFor="booking-date-filter"
            className="mb-1.5 block text-xs font-medium text-[#756b60]"
          >
            Event date
          </label>
          <input
            id="booking-date-filter"
            type="date"
            value={dateFilter}
            onChange={(event) => {
              setDateFilter(event.target.value);
              setCurrentPage(1);
            }}
            className="min-h-11 w-full rounded-xl border border-[#ded5ca] bg-white px-3 text-sm text-[#302820] outline-none focus:border-[#7a4e2a]"
          />
        </div>

        <div>
          <label
            htmlFor="booking-category-filter"
            className="mb-1.5 block text-xs font-medium text-[#756b60]"
          >
            Service category
          </label>
          <select
            id="booking-category-filter"
            value={categoryFilter}
            onChange={(event) => {
              setCategoryFilter(event.target.value);
              setCurrentPage(1);
            }}
            className="min-h-11 w-full rounded-xl border border-[#ded5ca] bg-white px-3 text-sm text-[#302820] outline-none focus:border-[#7a4e2a]"
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {(searchTerm || dateFilter || categoryFilter !== "all") && (
          <div className="sm:col-span-2 lg:col-span-3">
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setDateFilter("");
                setCategoryFilter("all");
                setCurrentPage(1);
              }}
              className="text-sm font-medium text-[#62452e] hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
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
        {paginatedBookings.map((booking) => {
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
                    <p className="mt-1 text-sm text-[#756b60]">Not provided</p>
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
                        event.target.value as BookingStatus,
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

        {filteredBookings.length === 0 && (
          <div className="rounded-2xl border border-[#e8e0d6] bg-white p-10 text-center">
            <h3 className="font-semibold text-[#302820]">
              No matching bookings found
            </h3>
            <p className="mt-2 text-sm text-[#756b60]">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </div>

      {filteredBookings.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e8e0d6] pt-5">
          <p className="text-sm text-[#756b60]">
            Showing{" "}
            <span className="font-medium text-[#302820]">
              {startIndex + 1}–
              {Math.min(
                startIndex + BOOKINGS_PER_PAGE,
                filteredBookings.length,
              )}
            </span>{" "}
            of{" "}
            <span className="font-medium text-[#302820]">
              {filteredBookings.length}
            </span>{" "}
            bookings
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              aria-label="Previous bookings page"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#ded5ca] text-[#62452e] transition hover:bg-[#f5f0ea] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={19} aria-hidden="true" />
            </button>

            <span className="min-w-20 text-center text-sm text-[#756b60]">
              Page {currentPage} of {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
              aria-label="Next bookings page"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#ded5ca] text-[#62452e] transition hover:bg-[#f5f0ea] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
