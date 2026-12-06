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


export type BookingStatus =
  | "New"
  | "Contacted"
  | "Confirmed"
  | "Completed"
  | "Cancelled";

export type BookingInquiry = {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
  serviceId: string | null;
  serviceTitle: string;
  eventType: string | null;
  eventDate: string | null;
  eventLocation: string | null;
  budgetRange: string | null;
  message: string | null;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
};

export type BookingInquiryInput = {
  fullName: string;
  phone: string;
  email?: string;
  serviceId?: string;
  serviceTitle: string;
  eventType?: string;
  eventDate?: string;
  eventLocation?: string;
  budgetRange?: string;
  message?: string;
};


export type ServiceInput = Omit<Service, "id">;
export type GalleryItemInput = Omit<GalleryItem, "id">;
