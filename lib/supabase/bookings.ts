
import type { SupabaseClient } from "@supabase/supabase-js";
import type {
  BookingInquiry,
  BookingStatus,
} from "@/lib/cms-types";

import type { BookingInquiryInput } from "@/lib/cms-types";

const columns = `
  id,
  full_name,
  phone,
  email,
  service_id,
  service_title,
  event_type,
  event_date,
  event_location,
  budget_range,
  message,
  status,
  created_at,
  updated_at
`;

function mapBooking(row: Record<string, unknown>): BookingInquiry {
  return {
    id: String(row.id),
    fullName: String(row.full_name),
    phone: String(row.phone),
    email: typeof row.email === "string" ? row.email : null,
    serviceId: typeof row.service_id === "string" ? row.service_id : null,
    serviceTitle: String(row.service_title),
    eventType: typeof row.event_type === "string" ? row.event_type : null,
    eventDate: typeof row.event_date === "string" ? row.event_date : null,
    eventLocation:
      typeof row.event_location === "string" ? row.event_location : null,
    budgetRange:
      typeof row.budget_range === "string" ? row.budget_range : null,
    message: typeof row.message === "string" ? row.message : null,
    status: row.status as BookingStatus,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export async function getBookingInquiries(
  client: SupabaseClient,
): Promise<BookingInquiry[]> {
  const { data, error } = await client
    .from("booking_inquiries")
    .select(columns)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return ((data ?? []) as Record<string, unknown>[]).map(mapBooking);
}

export async function updateBookingStatus(
  client: SupabaseClient,
  id: string,
  status: BookingStatus,
): Promise<BookingInquiry> {
  const { data, error } = await client
    .from("booking_inquiries")
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select(columns)
    .single();

  if (error) throw error;



  

  return mapBooking(data as Record<string, unknown>);
}

export async function createBookingInquiry(
  client: SupabaseClient,
  input: BookingInquiryInput,
): Promise<void> {
  const { error } = await client.from("booking_inquiries").insert({
    full_name: input.fullName,
    phone: input.phone,
    email: input.email || null,
    service_id: input.serviceId || null,
    service_title: input.serviceTitle,
    event_type: input.eventType || null,
    event_date: input.eventDate || null,
    event_location: input.eventLocation || null,
    budget_range: input.budgetRange || null,
    message: input.message || null,
    status: "New",
  });

  if (error) throw error;
}