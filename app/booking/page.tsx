import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import { createClient } from "@/lib/supabase/server";
import { getServices } from "@/lib/supabase/services";
import type { Service } from "@/lib/cms-types";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { businessInfo } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book Photography & Videography Services",
  description:
    "Tell FotoIndia about your event and enquire about professional photography and videography services in Bengaluru.",
  alternates: {
    canonical: "/booking",
  },
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const params = await searchParams;

  const requestedServiceId =
    typeof params.service === "string" ? params.service : "";
  let services: Service[] = [];
  let servicesUnavailable = false;

  try {
    const client = await createClient();
    services = await getServices(client);
  } catch {
    servicesUnavailable = true;
  }

  const selectedServiceId = services.some(
    (service) => service.id === requestedServiceId,
  )
    ? requestedServiceId
    : "";

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-[#f7f4ef]">
      <section className="px-5 pb-20 pt-36 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#7a4e2a]">
              Let's plan something memorable
            </p>

            <h1 className="serif mt-5 text-4xl leading-tight text-[#211a15] sm:text-6xl">
              Tell us about your special day.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#5f5951]">
              Share a few details about your event. Our team will get in touch
              to understand your requirements and discuss the right photography
              or videography package.
            </p>
          </div>

          <div className="grid gap-10 rounded-3xl border border-[#e7e0d7] bg-[#fffdf9] p-6 shadow-sm sm:p-10 lg:grid-cols-[1fr_280px] lg:gap-14">
            <div>
              <h2 className="serif mb-2 text-2xl text-[#211a15]">
                Booking enquiry
              </h2>

              <p className="mb-8 text-sm leading-6 text-[#5f5951]">
                Fields marked with * are required.
              </p>

              {servicesUnavailable ? (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
                >
                  Our booking form is temporarily unavailable. Please contact us
                  directly by phone or WhatsApp.
                </p>
              ) : services.length === 0 ? (
                <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
                  No services are currently available for booking. Please
                  contact our team directly.
                </p>
              ) : (
                <BookingForm
                  services={services}
                  selectedServiceId={selectedServiceId}
                />
              )}
            </div>

            <aside className="border-t border-[#e7e0d7] pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a4e2a]">
                Get in touch
              </p>

              <h2 className="serif mt-4 text-2xl text-[#211a15]">
                Prefer a conversation?
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#5f5951]">
                You can also speak directly with our team about your event.
              </p>

              <a
                href={businessInfo.phone.telephoneUrl}
                className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-[#211a15] underline underline-offset-4"
              >
                <Phone aria-hidden="true" className="mr-2 h-4 w-4" strokeWidth={1.75} />
                {businessInfo.phone.display}
              </a>

              <a
                href={businessInfo.phone.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center rounded-full border border-[#817a72] px-5 py-2 text-sm font-medium text-[#211a15] transition hover:bg-[#211a15] hover:text-white"
              >
                <MessageCircle aria-hidden="true" className="mr-2 h-4 w-4" strokeWidth={1.75} />
                Chat on WhatsApp
              </a>

              <p className="mt-8 inline-flex items-start text-xs leading-6 text-[#5f5951]">
                <MapPin aria-hidden="true" className="mr-2 mt-1 h-4 w-4 shrink-0" strokeWidth={1.75} />
                Based in Bengaluru, Karnataka, India.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
