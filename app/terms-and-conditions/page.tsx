
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { businessInfo } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | FotoIndia",
  description:
    "Read the terms and conditions governing the use of the FotoIndia website and photography, videography and event services.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
  openGraph: {
    title: "Terms & Conditions | FotoIndia",
    description:
      "Terms governing the use of the FotoIndia website and services.",
    url: "https://fotoindia.in/terms-and-conditions",
    siteName: "FotoIndia",
    locale: "en_IN",
    type: "website",
  },
};

const sections = [
  {
    title: "Agreement and acceptance",
    paragraphs: [
      "These Terms & Conditions govern your access to and use of the FotoIndia website and the photography, videography and related services offered by FotoIndia (\"we\", \"us\" or \"our\").",
      "By browsing this website, submitting an enquiry, accepting a quotation or confirming a booking, you agree to the terms that apply to your interaction with us. A separate written quotation, booking confirmation or service agreement may contain additional details for a particular assignment.",
      "If a specific booking document conflicts with these general terms, the agreed written booking document will take precedence for that assignment, to the extent of the conflict.",
    ],
  },
  {
    title: "Our services",
    paragraphs: [
      "FotoIndia provides photography, videography, event coverage and related creative services. The exact services, coverage hours, team size, deliverables and other inclusions will be described in the quotation or written booking confirmation.",
      "Our website portfolio is intended to demonstrate our creative work and style. It does not guarantee that every image, technique, location, setup or result shown will be reproduced in another assignment.",
      "We may update, modify or discontinue website content and service offerings from time to time. Any change to an already confirmed booking will be discussed with the client.",
    ],
  },
  {
    title: "Enquiries and booking confirmation",
    paragraphs: [
      "Submitting an enquiry or receiving a quotation does not, by itself, reserve a date or confirm a booking.",
      "A booking is considered confirmed only after FotoIndia has accepted the assignment in writing and the agreed booking advance, if applicable, has been received.",
      "The client should review the event date, venue, schedule, selected package, deliverables and agreed fees in the booking confirmation. Any corrections should be raised before the assignment.",
      "Dates are subject to availability until the booking has been confirmed.",
    ],
  },
  {
    title: "Pricing and payments",
    paragraphs: [
      "The applicable service fee, booking advance, payment milestones, taxes and any additional charges will be communicated in the quotation or booking confirmation.",
      "Unless otherwise agreed in writing, the booking advance is adjusted against the total agreed service fee. The remaining balance must be paid according to the payment schedule confirmed for the assignment.",
      "Additional coverage hours, extra locations, travel, accommodation, special equipment, additional edits, albums, prints or other work outside the agreed scope may involve additional charges. We will communicate applicable charges before proceeding wherever reasonably possible.",
      "Deliverables may be withheld until outstanding payments due under the booking have been cleared, subject to applicable law and the written agreement.",
    ],
  },
  {
    title: "Cancellation and refunds",
    paragraphs: [
      "If a client needs to cancel a confirmed booking, the client should notify FotoIndia in writing as soon as reasonably possible.",
      "Any refund will be assessed based on the work already performed, expenses or third-party commitments already incurred, and the cancellation terms agreed in the booking confirmation. Any amount retained or refunded will be communicated to the client.",
      "A booking advance is not automatically refundable in every circumstance. However, any cancellation charge or deduction will be assessed in accordance with the agreed booking terms and applicable law.",
      "If FotoIndia must cancel an assignment, we will inform the client promptly and discuss an appropriate resolution, including a refund of amounts received for services that will not be provided, subject to applicable law and any agreed arrangements.",
    ],
  },
  {
    title: "Rescheduling and changes",
    paragraphs: [
      "Requests to change an event date, venue, schedule or scope should be made in writing. Rescheduling is subject to the availability of our team and any relevant third-party services.",
      "A change in date or scope may affect the agreed price, travel arrangements, deliverables or production schedule. Any revised terms will be communicated before the change is confirmed.",
      "Where a requested new date is unavailable, the parties will discuss available alternatives and any applicable cancellation or refund arrangements under the original booking terms.",
    ],
  },
  {
    title: "Client responsibilities",
    paragraphs: [
      "The client is responsible for providing accurate event details, access to the agreed venues and timely information needed to perform the assignment.",
      "The client should arrange any venue permissions, event permissions, permits or approvals required for photography, videography, drone operations or other planned activities, unless the booking confirmation expressly assigns that responsibility to FotoIndia.",
      "The client should inform us in advance about important people, moments, restrictions, cultural requirements, shot requests and any limitations on photographing guests.",
      "The client is responsible for ensuring that any material, photographs, music, logos or other content supplied to us may lawfully be used for the requested work.",
    ],
  },
  {
    title: "Coverage, creative approach and deliverables",
    paragraphs: [
      "We will make reasonable efforts to provide the services described in the confirmed booking. Photography and videography are creative services, and the final result may be influenced by lighting, weather, venue restrictions, schedules, guest cooperation and other circumstances outside our reasonable control.",
      "The number and type of edited photographs, films, albums, formats and delivery method will be based on the confirmed package or written agreement.",
      "Raw photographs, unedited footage, project files and working files are not included unless expressly agreed in writing.",
      "Editing, colour treatment, image selection and final presentation will follow FotoIndia's creative approach, while taking account of the agreed brief. Any included revisions or additional editing requests will be governed by the booking confirmation.",
      "We will communicate an estimated delivery schedule for the assignment. Delivery times may vary depending on the scope of work, season, workload, client selections and other reasonable production requirements. If a significant delay is anticipated, we will communicate it to the client.",
    ],
  },
  {
    title: "Copyright and permitted use",
    paragraphs: [
      "Unless otherwise agreed in writing, intellectual property rights in photographs, videos and other original creative material produced by FotoIndia remain with the applicable creator or rights holder, subject to applicable law.",
      "Once all amounts due for the assignment have been paid, the client receives permission to use the final delivered material for personal, non-commercial purposes, such as sharing with family and friends, unless the booking agreement states otherwise.",
      "Commercial use, resale, licensing to third parties, substantial alteration or use in advertising requires prior written permission from the relevant rights holder.",
      "Clients must not remove copyright notices or present FotoIndia's work as the work of another creator.",
    ],
  },
  {
    title: "Portfolio and promotional use",
    paragraphs: [
      "We value the privacy and preferences of our clients. FotoIndia will seek the client's permission before using identifiable client photographs or event footage for public portfolio, website, social media, advertising or promotional purposes.",
      "Clients may communicate any image-use restrictions or privacy preferences in writing, preferably before the event. Any agreed restrictions will be considered when selecting material for publication.",
      "This section does not affect any separate written permission or release that the client has voluntarily provided.",
    ],
  },
  {
    title: "Website use and intellectual property",
    paragraphs: [
      "All website content, including text, branding, graphics, design elements, photographs and videos, is owned by or licensed to FotoIndia or the relevant rights holders and is protected by applicable intellectual property laws.",
      "You may browse and share links to our website for personal, lawful purposes. You must not copy, reproduce, distribute, commercially exploit or modify website content without prior written permission from the relevant rights holder.",
      "You agree not to misuse the website, attempt to interfere with its operation, introduce malicious code, or use it for unlawful, fraudulent or infringing activities.",
    ],
  },
  {
    title: "Third-party services and links",
    paragraphs: [
      "Our website may contain links to third-party websites or use third-party services for hosting, media delivery, maps, communication or other functions.",
      "Those services are operated independently and may have their own terms, privacy policies and availability. FotoIndia is not responsible for the content, policies or operation of third-party websites and services.",
    ],
  },
  {
    title: "Events beyond reasonable control",
    paragraphs: [
      "Neither party will be treated as having breached an obligation to the extent that performance is prevented or materially delayed by circumstances beyond reasonable control, such as natural disasters, severe weather, government restrictions, public emergencies, transport disruption, venue closure or serious illness.",
      "The affected party should notify the other party as soon as reasonably possible. Both parties will make reasonable efforts to find a practical alternative, including rescheduling where possible. Any financial adjustments will be handled under the booking agreement and applicable law.",
    ],
  },
  {
    title: "Limitation of responsibility",
    paragraphs: [
      "We will take reasonable care in providing our services and handling client material. However, we cannot guarantee uninterrupted website availability or that every external factor affecting an event or production will be within our control.",
      "To the extent permitted by applicable law, FotoIndia will not be responsible for indirect or consequential losses arising from circumstances beyond our reasonable control.",
      "Nothing in these terms excludes or limits any liability, right or remedy that cannot lawfully be excluded or limited under applicable law.",
    ],
  },
  {
    title: "Privacy and personal information",
    paragraphs: [
      "Information submitted through our website or during a booking may be used to respond to enquiries, manage assignments, communicate with clients, process payments and provide our services.",
      "We will handle personal information in accordance with applicable Indian law and any privacy notice or policy published by FotoIndia. Please avoid submitting sensitive personal information through general enquiry forms unless it is necessary for your request.",
    ],
  },
  {
    title: "Changes to these terms",
    paragraphs: [
      "We may revise these Terms & Conditions to reflect changes in our services, website or legal requirements. The updated version will be published on this page with a revised effective date.",
      "Changes to these general website terms will not automatically rewrite the specific commercial terms of a booking that has already been confirmed, unless the parties agree otherwise or applicable law requires it.",
    ],
  },
  {
    title: "Governing law and disputes",
    paragraphs: [
      "These terms are governed by the laws of India.",
      "If a concern or dispute arises, the parties should first attempt to resolve it through good-faith communication. Where a dispute cannot be resolved informally, it will be subject to the jurisdiction of the competent courts in Bengaluru, Karnataka, to the extent permitted by applicable law.",
    ],
  },
  {
    title: "Contact information",
    paragraphs: [
      "For questions about these Terms & Conditions, a booking or our services, you can contact FotoIndia using the details below.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="terms-hero">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="terms-back min-h-11 min-w-11 justify-center" aria-label="Back to home" title="Back to home">
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>

          <div className="terms-hero-content">
            <p className="terms-eyebrow">The details that matter</p>
            <h1 className="serif">Terms & Conditions</h1>
            <p>
              A clear understanding makes every story better. Please take a
              moment to read the terms that guide your experience with FotoIndia.
            </p>
            <span className="terms-effective">
              Effective date: 11 December 2026
            </span>
          </div>
        </div>
      </section>

      <section className="terms-content">
        <div className="terms-layout">
          <aside className="terms-sidebar">
            <p className="terms-eyebrow">On this page</p>
            <nav aria-label="Terms and conditions sections">
              {sections.map((section, index) => (
                <a key={section.title} href={`#terms-${index + 1}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="terms-article">
            <div className="terms-introduction">
              <p className="terms-eyebrow">Welcome to FotoIndia</p>
              <h2 className="serif">A thoughtful agreement, from the beginning.</h2>
              <p>
                These terms explain how our website and services work, what
                clients can expect from us, and the responsibilities we share.
                For a particular assignment, always refer to your written
                quotation and booking confirmation.
              </p>
            </div>

            {sections.map((section, index) => (
              <section
                key={section.title}
                id={`terms-${index + 1}`}
                className="terms-section"
              >
                <p className="terms-section-number">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="serif">{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                {section.title === "Contact information" && (
                  <div className="terms-contact-card">
                    <strong>{businessInfo.name}</strong>
                    <a href={`mailto:${businessInfo.email}`}>
                      {businessInfo.email}
                    </a>
                    <a href={businessInfo.phone.telephoneUrl}>
                      {businessInfo.phone.display}
                    </a>
                    <p>{businessInfo.address.full}</p>
                  </div>
                )}
              </section>
            ))}

            <div className="terms-ending">
              <p className="serif">Thank you for choosing FotoIndia.</p>
              <Link href="/booking">
                Start a conversation <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
