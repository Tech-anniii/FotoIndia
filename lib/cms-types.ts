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

export type HomepageHeroSlide = {
  id: string;
  imageUrl: string;
  imagePath: string;
  alt: string;
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
};

export type HomepageHeroSlideInput = {
  imageUrl: string;
  imagePath: string;
  alt: string;
  sortOrder: number;
  isPublished: boolean;
};

export type HomepageHeroSlideUpdate = Pick<
  HomepageHeroSlideInput,
  "alt" | "sortOrder" | "isPublished"
>;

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

export type CoupleAlbum = {
  id: string;
  coupleNames: string;
  slug: string;
  description: string;
  coverImage: string;
  coverImagePath: string;
  coverAlt: string;
  weddingDate: string | null;
  location: string | null;
  isPublished: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type CoupleAlbumImage = {
  id: string;
  albumId: string;
  imageUrl: string;
  storagePath: string;
  alt: string;
  sortOrder: number;
  createdAt: string;
};

export type CoupleAlbumInput = {
  coupleNames: string;
  slug: string;
  description?: string;
  coverImage?: string;
  coverImagePath?: string;
  coverAlt?: string;
  weddingDate?: string;
  location?: string;
  isPublished: boolean;
  sortOrder: number;
};

export type CoupleAlbumImageInput = {
  albumId: string;
  imageUrl: string;
  storagePath: string;
  alt?: string;
  sortOrder: number;
};

export type Film = {
  id: string;
  title: string;
  description: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  thumbnailUrl: string;
  isPublished: boolean;
  isFeatured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type FilmInput = {
  title: string;
  description?: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  thumbnailUrl?: string;
  isPublished: boolean;
  sortOrder: number;
};


export type BlogPostStatus = "draft" | "published";

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: Record<string, unknown>;

  cover_image: string;
  cover_image_path: string;
  cover_alt: string;

  category: string;
  tags: string[];

  author: string;
  status: BlogPostStatus;
  is_featured: boolean;

  published_at: string | null;

  seo_title: string;
  seo_description: string;

  created_at: string;
  updated_at: string;
};

export type BlogPostInput = {
  title: string;
  slug: string;
  excerpt?: string;
  content: Record<string, unknown>;

  cover_image?: string;
  cover_image_path?: string;
  cover_alt?: string;

  category?: string;
  tags?: string[];

  author?: string;
  status: BlogPostStatus;
  is_featured?: boolean;

  published_at?: string | null;

  seo_title?: string;
  seo_description?: string;
};



export type ServiceInput = Omit<Service, "id">;
export type GalleryItemInput = Omit<GalleryItem, "id">;
