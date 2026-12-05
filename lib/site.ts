export type BusinessInfo = {
  name: string;
  websiteUrl: string;
  googleMapsUrl: string;
  phone: {
    display: string;
    e164: string;
    telephoneUrl: string;
    whatsappUrl: string;
  };
  address: {
    full: string;
    streetAddress: string;
    neighborhood: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
  };
  email: string;
};

export const businessInfo = {
  name: "FotoIndia",
  websiteUrl: "https://fotoindia.in",
  googleMapsUrl: "https://maps.app.goo.gl/EttkhRBLArBnJLTj8",
  phone: {
    display: "+91 98440 93173",
    e164: "+919844093173",
    telephoneUrl: "tel:+919844093173",
    whatsappUrl: "https://wa.me/919844093173",
  },
  address: {
    full: "65/B, Sri Krishnadevaraya Road, Near Hoshalli Metro Station, Hoshalli Extension, Hosahalli Extension, Vijayanagar, Bengaluru, Karnataka 560040, India",
    streetAddress:
      "65/B, Sri Krishnadevaraya Road, Near Hoshalli Metro Station, Hoshalli Extension, Hosahalli Extension, Vijayanagar",
    neighborhood: "Vijayanagar",
    locality: "Bengaluru",
    region: "Karnataka",
    postalCode: "560040",
    country: "IN",
  },
  email: "info@mgentertainment.in",
} as const satisfies BusinessInfo;

export const siteConfig = {
  name: businessInfo.name,
  tagline: "We Capture. We Create. We Celebrate.",
  description:
    "FotoIndia is a Bengaluru-based photography, videography and event entertainment company creating memorable experiences and visual stories.",
  location: businessInfo.address.full,
  city: businessInfo.address.locality,
  phone: businessInfo.phone.display,
  email: businessInfo.email,
  whatsapp: businessInfo.phone.e164.replace("+", ""),
  social: {
    instagram: "#",
    facebook: "#",
    youtube: "#",
  },
};