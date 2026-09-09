"use client";

import { useEffect, useState } from "react";
import {
  Service,
  getServices,
} from "@/lib/admin-store";

export default function ServicesGrid() {
  const [services, setServices] =
    useState<Service[]>([]);

  useEffect(() => {
    setServices(getServices());
  }, []);

  if (!services.length) {
    return (
      <div className="py-16 text-center">
        <p className="text-black/50">
          No services available yet.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

      {services.map((service) => (
        <a
          key={service.id}
          href={`/${service.slug}`}
          className="group overflow-hidden rounded-2xl border border-black/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >

          <div className="aspect-[4/3] overflow-hidden bg-[#e7e0d6]">

            {service.image ? (
              <img
                src={service.image}
                alt={service.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-black/40">
                Image coming soon
              </div>
            )}

          </div>

          <div className="p-6">

            <h3 className="text-xl font-serif">
              {service.title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-black/55">
              {service.description}
            </p>

            <span className="mt-5 inline-block text-sm font-medium">
              Explore →
            </span>

          </div>

        </a>
      ))}

    </div>
  );
}