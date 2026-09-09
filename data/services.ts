export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  heroImage: string;
  imageAlt: string;
  gallery: {
    alt: string;
  }[];
  features: string[];
}

export const services: Service[] = [
  {
    slug: "wedding-photographers-bangalore",
    title: "Wedding Photography",
    shortTitle: "Weddings",
    description:
      "Capture the magic of your special day with our professional wedding photography and videography services.",
    heroImage: "/images/hero.jpg",
    imageAlt: "MG Entertainment wedding photography in Bengaluru",      
    gallery: [
      {
        alt: "Bride and groom wedding photography by MG Entertainment",
      },
      {
        alt: "Traditional wedding ceremony photography in Bengaluru",
      },
      {
        alt: "Candid wedding photography by MG Entertainment",
      },
      {
        alt: "Wedding couple portrait photography in Bengaluru",
      },
      {
        alt: "Wedding family photography by MG Entertainment",
      },
      {
        alt: "Wedding celebration photography in Bengaluru",
      },
    ],

    features: [
      "Candid Photography",
      "Traditional Photography",
      "Wedding Videography",
      "Cinematic Wedding Films",
      "Drone Photography",
      "Wedding Albums",
    ],
  },

  {
    slug: "pre-wedding-photoshoot-bangalore",
    title: "Pre Wedding Photoshoot",
    shortTitle: "Pre Wedding",
    description:
      "Creative pre-wedding photography sessions designed to capture the chemistry, emotions and story of every couple.",
    heroImage: "/images/hero.jpg",
    imageAlt: "MG Entertainment pre wedding photoshoot in Bengaluru",

    gallery: [
      {
        alt: "Pre wedding couple photography in Bengaluru",
      },
      {
        alt: "Romantic pre wedding photoshoot by MG Entertainment",
      },
      {
        alt: "Outdoor pre wedding photography in Bengaluru",
      },
      {
        alt: "Couple portrait during pre wedding photoshoot",
      },
    ],

    features: [
      "Outdoor Photoshoots",
      "Indoor Photoshoots",
      "Couple Portraits",
      "Cinematic Videos",
      "Creative Concepts",
    ],
  },

  {
    slug: "maternity-photographers-bangalore",
    title: "Maternity Photography",
    shortTitle: "Maternity Photography",
    description:
      "Beautiful maternity photography sessions that preserve the special memories of pregnancy and motherhood.",
    heroImage: "/images/hero.jpg",
    imageAlt: "MG Entertainment maternity photography in Bengaluru",

    gallery: [
      {
        alt: "Maternity photography session in Bengaluru",
      },
      {
        alt: "Pregnancy photoshoot by MG Entertainment",
      },
      {
        alt: "Maternity couple photography in Bengaluru",
      },
      {
        alt: "Motherhood portrait photography",
      },
    ],

    features: [
      "Maternity Portraits",
      "Couple Maternity Shoots",
      "Indoor Sessions",
      "Outdoor Sessions",
      "Creative Concepts",
    ],
  },

  {
    slug: "baby-shower-photographers-bangalore",
    title: "Baby Shower Photography",
    shortTitle: "Baby Shower",
    description:
      "Capture the joy, emotions and celebrations of your baby shower with professional photography and videography.",
    heroImage: "/images/hero.jpg",
    imageAlt: "MG Entertainment baby shower photography in Bengaluru",

    gallery: [
      {
        alt: "Baby shower celebration photography in Bengaluru",
      },
      {
        alt: "Baby shower couple photography",
      },
      {
        alt: "Baby shower family photography by MG Entertainment",
      },
      {
        alt: "Baby shower event photography",
      },
    ],

    features: [
      "Event Photography",
      "Candid Photography",
      "Family Portraits",
      "Event Videography",
      "Highlight Videos",
    ],
  },

  {
    slug: "birthday-photographers-bangalore",
    title: "Birthday Photography",
    shortTitle: "Birthday Photography",
    description:
      "Professional birthday event photography capturing every smile, celebration and unforgettable moment.",
    heroImage: "/images/hero.jpg",
    imageAlt: "MG Entertainment birthday photography in Bengaluru",

    gallery: [
      {
        alt: "Birthday celebration photography in Bengaluru",
      },
      {
        alt: "Birthday party candid photography",
      },
      {
        alt: "Birthday cake celebration photography",
      },
      {
        alt: "Birthday family photography by MG Entertainment",
      },
    ],

    features: [
      "Birthday Photography",
      "Candid Photography",
      "Kids Birthday Photography",
      "Birthday Videography",
      "Event Highlights",
    ],
  },

  {
    slug: "events-photographers-bangalore",
    title: "Event Photography",
    shortTitle: "Events",
    description:
      "Professional photography and videography for corporate events, private celebrations and special occasions.",
    heroImage: "/images/hero.jpg",
    imageAlt: "MG Entertainment event photography in Bengaluru",

    gallery: [
      {
        alt: "Professional event photography in Bengaluru",
      },
      {
        alt: "Corporate event photography by MG Entertainment",
      },
      {
        alt: "Event celebration photography",
      },
      {
        alt: "Candid event photography in Bengaluru",
      },
    ],

    features: [
      "Corporate Events",
      "Private Events",
      "Candid Photography",
      "Event Videography",
      "Highlight Videos",
    ],
  },
];
