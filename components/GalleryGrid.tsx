"use client";

import { useEffect, useState } from "react";
import {
  GalleryItem,
  getGallery,
} from "@/lib/admin-store";

type Props = {
  category?: string;
  serviceId?: string;
  featuredOnly?: boolean;
};

export default function GalleryGrid({
  category,
  serviceId,
  featuredOnly = false,
}: Props) {
  const [gallery, setGallery] =
    useState<GalleryItem[]>([]);

  useEffect(() => {
    setGallery(getGallery());
  }, []);

  let filteredGallery = gallery;

  if (category) {
    filteredGallery =
      filteredGallery.filter(
        (item) =>
          item.category === category
      );
  }

  if (serviceId) {
    filteredGallery =
      filteredGallery.filter(
        (item) =>
          item.serviceId === serviceId
      );
  }

  if (featuredOnly) {
    filteredGallery =
      filteredGallery.filter(
        (item) => item.featured
      );
  }

  if (!filteredGallery.length) {
    return (
      <div className="py-16 text-center">
        <p className="text-black/50">
          No photography work available yet.
        </p>
      </div>
    );
  }

  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">

      {filteredGallery.map((item) => (
        <div
          key={item.id}
          className="mb-5 break-inside-avoid overflow-hidden rounded-2xl bg-white"
        >

          <div className="bg-[#e7e0d6]">

            {item.image ? (
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="h-auto w-full object-cover transition duration-500 hover:scale-[1.02]"
              />
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center text-sm text-black/40">
                Image coming soon
              </div>
            )}

          </div>

          <div className="p-4">

            <h3 className="font-medium">
              {item.title}
            </h3>

            <p className="mt-1 text-xs uppercase tracking-wider text-black/40">
              {item.category}
            </p>

          </div>

        </div>
      ))}

    </div>
  );
}