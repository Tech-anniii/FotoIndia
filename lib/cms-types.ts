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

export type ServiceInput = Omit<Service, "id">;
export type GalleryItemInput = Omit<GalleryItem, "id">;
