export type Service = {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  alt: string;
  featured: boolean;
};

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  serviceId: string;
  image: string;
  alt: string;
  featured: boolean;
};

const SERVICES_KEY = "mg-entertainment-services";
const GALLERY_KEY = "mg-entertainment-gallery";

export const defaultServices: Service[] = [
  {
    id: "wedding-photography",
    title: "Wedding Photography",
    slug: "wedding-photography-bangalore",
    description:
      "Professional wedding photography capturing every important moment of your special day.",
    image: "",
    alt: "Wedding photography by MG Entertainment",
    featured: true,
  },
  {
    id: "pre-wedding",
    title: "Pre Wedding Photoshoot",
    slug: "pre-wedding-photoshoot-bangalore",
    description:
      "Creative and romantic pre-wedding photography sessions designed around your story.",
    image: "",
    alt: "Pre wedding photoshoot by MG Entertainment",
    featured: true,
  },
  {
    id: "maternity",
    title: "Maternity Photography",
    slug: "maternity-photographers-bangalore",
    description:
      "Beautiful maternity photography sessions that preserve the memories of this special phase.",
    image: "",
    alt: "Maternity photography by MG Entertainment",
    featured: true,
  },
];

const defaultGallery: GalleryItem[] = [
  {
    id: "gallery-1",
    title: "Wedding Moments",
    category: "Wedding",
    serviceId: "wedding-photography",
    image: "",
    alt: "Wedding photography by MG Entertainment",
    featured: true,
  },
  {
    id: "gallery-2",
    title: "Pre Wedding Story",
    category: "Pre Wedding",
    serviceId: "pre-wedding",
    image: "",
    alt: "Pre wedding photography by MG Entertainment",
    featured: true,
  },
  {
    id: "gallery-3",
    title: "Maternity Moments",
    category: "Maternity",
    serviceId: "maternity",
    image: "",
    alt: "Maternity photography by MG Entertainment",
    featured: false,
  },
];

function isBrowser() {
  return typeof window !== "undefined";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function stringValue(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function booleanValue(value: unknown) {
  return typeof value === "boolean" ? value : false;
}

function normaliseService(value: unknown): Service | null {
  if (!isRecord(value)) return null;

  const id = stringValue(value.id);
  const title = stringValue(value.title);
  const slug = stringValue(value.slug);

  if (!id || !title || !slug) return null;

  return {
    id,
    title,
    slug,
    description: stringValue(value.description),
    image: stringValue(value.image),
    alt: stringValue(value.alt),
    featured: booleanValue(value.featured),
  };
}

function normaliseGalleryItem(value: unknown): GalleryItem | null {
  if (!isRecord(value)) return null;

  const id = stringValue(value.id);
  const title = stringValue(value.title);

  if (!id || !title) return null;

  return {
    id,
    title,
    category: stringValue(value.category, "Other"),
    // Older records did not have a service relationship.
    serviceId: stringValue(value.serviceId),
    image: stringValue(value.image),
    alt: stringValue(value.alt),
    featured: booleanValue(value.featured),
  };
}

function getStoredArray(key: string): unknown[] | null {
  const stored = localStorage.getItem(key);

  if (!stored) return null;

  try {
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function getServices(): Service[] {
  if (!isBrowser()) {
    return defaultServices;
  }

  const stored = getStoredArray(SERVICES_KEY);

  if (!stored) {
    localStorage.setItem(
      SERVICES_KEY,
      JSON.stringify(defaultServices)
    );

    return defaultServices;
  }

  return stored
    .map(normaliseService)
    .filter((service): service is Service => service !== null);
}

export function saveServices(services: Service[]) {
  if (!isBrowser()) return;

  localStorage.setItem(
    SERVICES_KEY,
    JSON.stringify(services)
  );
}

export function getGallery(): GalleryItem[] {
  if (!isBrowser()) {
    return defaultGallery;
  }

  const stored = getStoredArray(GALLERY_KEY);

  if (!stored) {
    localStorage.setItem(
      GALLERY_KEY,
      JSON.stringify(defaultGallery)
    );

    return defaultGallery;
  }

  return stored
    .map(normaliseGalleryItem)
    .filter((item): item is GalleryItem => item !== null);
}

export function saveGallery(gallery: GalleryItem[]) {
  if (!isBrowser()) return;

  localStorage.setItem(
    GALLERY_KEY,
    JSON.stringify(gallery)
  );
}
