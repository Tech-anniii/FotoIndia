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
  googleMapsUrl: "",
  phone: {
    display: "9845207421",
    e164: "+919845207421",
    telephoneUrl: "tel:+919845207421",
    whatsappUrl: "https://wa.me/919845207421",
  },
  address: {
    full: "65/B, Pipeline Road, Vijayanagar, Bangalore 560040",
    streetAddress: "65/B, Pipeline Road",
    neighborhood: "Vijayanagar",
    locality: "Bangalore",
    region: "Karnataka",
    postalCode: "560040",
    country: "IN",
  },
  email: "Madhanmb96@gmail.com",
} as const satisfies BusinessInfo;
