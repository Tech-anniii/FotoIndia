export type PortfolioImage = {
  alt: string;
};

export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  description: string;
  coverAlt: string;
  images: PortfolioImage[];
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "royal-wedding-bengaluru",
    title: "A Royal Wedding",
    category: "Wedding Photography",
    location: "Bengaluru",
    year: "2026",
    description:
      "A beautiful wedding celebration filled with emotions, traditions, family moments and unforgettable memories.",

    coverAlt:
      "Bride and groom wedding photography by MG Entertainment in Bengaluru",

    images: [
      {
        alt: "Bride and groom wedding portrait in Bengaluru",
      },
      {
        alt: "Bride wedding portrait during traditional ceremony",
      },
      {
        alt: "Groom portrait during wedding celebration",
      },
      {
        alt: "Candid wedding moment captured by MG Entertainment",
      },
      {
        alt: "Traditional wedding ceremony photography in Bengaluru",
      },
      {
        alt: "Wedding family portrait photography",
      },
      {
        alt: "Bride and groom candid photography",
      },
      {
        alt: "Wedding celebration photography in Bengaluru",
      },
    ],
  },

  {
    slug: "timeless-pre-wedding",
    title: "Timeless Together",
    category: "Pre Wedding Photography",
    location: "Bengaluru",
    year: "2026",
    description:
      "A relaxed pre-wedding story capturing the chemistry, connection and personality of a beautiful couple.",

    coverAlt:
      "Couple during pre wedding photoshoot in Bengaluru",

    images: [
      {
        alt: "Couple portrait during pre wedding photoshoot",
      },
      {
        alt: "Romantic couple photography in Bengaluru",
      },
      {
        alt: "Outdoor pre wedding photoshoot",
      },
      {
        alt: "Couple walking during pre wedding photography session",
      },
      {
        alt: "Candid couple moment during pre wedding shoot",
      },
      {
        alt: "Cinematic pre wedding couple portrait",
      },
    ],
  },

  {
    slug: "beautiful-beginnings",
    title: "Beautiful Beginnings",
    category: "Maternity Photography",
    location: "Bengaluru",
    year: "2026",
    description:
      "A maternity photography story celebrating motherhood, love and the beginning of a beautiful new chapter.",

    coverAlt:
      "Maternity photography session by MG Entertainment in Bengaluru",

    images: [
      {
        alt: "Maternity portrait photography in Bengaluru",
      },
      {
        alt: "Pregnancy photoshoot by MG Entertainment",
      },
      {
        alt: "Maternity couple portrait",
      },
      {
        alt: "Motherhood portrait photography",
      },
      {
        alt: "Maternity outdoor photoshoot",
      },
      {
        alt: "Beautiful maternity photography session",
      },
    ],
  },

  {
    slug: "celebration-night",
    title: "A Night to Remember",
    category: "Event Photography",
    location: "Bengaluru",
    year: "2026",
    description:
      "A lively event captured through candid moments, celebrations, people and the energy of the evening.",

    coverAlt:
      "Event photography by MG Entertainment in Bengaluru",

    images: [
      {
        alt: "Event celebration photography in Bengaluru",
      },
      {
        alt: "Candid event photography",
      },
      {
        alt: "Guests enjoying an event in Bengaluru",
      },
      {
        alt: "Event stage photography",
      },
      {
        alt: "Family and friends event photography",
      },
      {
        alt: "Professional event photography by MG Entertainment",
      },
    ],
  },
];

export function getPortfolioProject(slug: string) {
  return portfolioProjects.find(
    (project) => project.slug === slug
  );
}