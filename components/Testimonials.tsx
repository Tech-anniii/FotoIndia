
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";

const testimonials = [
  {
    name: "Roopashree RM",
    review:
      "The photographer was highly skilled, paying great attention to detail and guiding me through the entire process. The results were stunning, and the editing was top-notch. The team understood what I wanted and delivered beyond expectations.",
    url: "https://www.google.com/maps/contrib/101339103580655924658/reviews?hl=en-IN",
  },
  {
    name: "Pooja Shri",
    review:
      "I got my entire wedding events captured by this amazing team! The entire team is very professional and will deliver the pics, videos and album as per your requirement. Truly exceptional team!",
    url: "https://www.google.com/maps/contrib/104907140244681761431/reviews?hl=en-IN",
  },
  {
    name: "Maongtemjen Lkr",
    review:
      "We had a positive experience with FOTO INDIA PHOTOGRAPHY; they were amiable, skilled, and creative. We hired them for a birthday celebration, and the results were excellent.",
    url: "https://www.google.com/maps/contrib/118298588414233269218/reviews?hl=en-IN",
  },
  {
    name: "Dod Ha",
    review:
      "Gagan and his crew from Foto India are thorough professionals and did an amazing job covering my son's wedding. They made sure every detail was captured beautifully and created custom videos that were outstanding.",
    url: "https://www.google.com/maps/contrib/112631517213626263084/reviews?hl=en-IN",
  },
  {
    name: "Jashwanth Gk",
    review:
      "Gagan is totally professional. Very flexible with his team for any wedding, maternity, traditional or pre-wedding shoot. I have recommended this place to many of my friends.",
    url: "https://www.google.com/maps/contrib/117250774048611992553/reviews?hl=en-IN",
  },
  {
    name: "roopak gowda",
    review:
      "Got my complete wedding event captured by this beautiful team. Very enthusiastic and talented team. Quality work at a reasonable price. I would definitely recommend them for photography and videography services.",
    url: "https://www.google.com/maps/contrib/100937468141970286435/reviews?hl=en-IN",
  },
  {
    name: "geet anju",
    review:
      "Foto India team is the best photographer I have ever hired. On time, and followed through on everything they said they would do. Amazing photographs!",
    url: "https://www.google.com/maps/contrib/107727647276329374642/reviews?hl=en-IN",
  },
  {
    name: "Lokesh krishna",
    review:
      "Absolutely stunning works! He has such an eye for great, natural photos and the album was great. You won't regret booking him.",
    url: "https://www.google.com/maps/contrib/103183564085862830840/reviews?hl=en-IN",
  },
  {
    name: "prasad artist",
    review:
      "Their photography and videography are exceptional, consistently garnering praise for their high quality and captivating work.",
    url: "https://www.google.com/maps/contrib/105641701675717915591/reviews?hl=en-IN",
  },
  {
    name: "Ruchika Srinivas",
    review:
      "Very professional photography. Good editing.",
    url: "https://www.google.com/maps/contrib/108015828391469023638/reviews?hl=en-IN",
  },
  {
    name: "diksha dinesh",
    review:
      "It was a great work by Foto India. The pictures came out so good, and so did the album and its arrangement. The team worked patiently and it was worth it.",
    url: "https://www.google.com/maps/contrib/100937468141533158002/reviews?hl=en-IN",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-[#f5f0e8] px-6 py-24 text-[#211a16] md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#92745e]">
              Kind words from our clients
            </p>
            <h2 className="text-4xl font-light leading-tight md:text-5xl">
              Stories that make
              <span className="font-semibold"> us proud.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#75675d] md:text-base">
              Every celebration has a story. Here is what our clients say about
              their experience with FotoIndia.
            </p>
          </div>

          <Link
            href="/booking"
            className="inline-flex w-fit items-center justify-center rounded-full bg-[#211a16] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#49372b]"
          >
            <CalendarDays aria-hidden="true" className="mr-2 h-4 w-4" strokeWidth={1.75} />
            Book Your Session
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="flex h-full flex-col justify-between rounded-2xl border border-[#e5dace] bg-[#fbf9f5] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                <div
                  className="mb-6 text-4xl leading-none text-[#a88a6d]"
                  aria-hidden="true"
                >
                  “
                </div>

                <p className="text-sm leading-7 text-[#62564e]">
                  {item.review}
                </p>
              </div>

              <div className="mt-8 border-t border-[#e8ded3] pt-5">
                <p className="font-semibold text-[#211a16]">{item.name}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-[#92745e] transition hover:text-[#211a16]"
                  aria-label={`View ${item.name}'s Google review profile`}
                >
                  Google reviewer
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
