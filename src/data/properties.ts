export type PlotOption = {
  size: string;
  price: string;
};

export type PropertyFeature = {
  label: string;
};

export type Property = {
  slug: string;
  name: string;
  offerLabel: string;
  description: string;
  locationLabel: string;
  locationArea: string;
  documentation: string;
  features: string[];
  plots: PlotOption[];
  startingPrice: string;
  mapArea: string;
  mapStatus: "area" | "confirmed";
  image: string;
};

export const properties: Property[] = [
  {
    slug: "karsana-phase-2",
    name: "Karsana (Phase 2)",
    offerLabel: "Presale Offer",
    description:
      "Premium plots in a secure, well-planned estate with modern infrastructure and high investment value.",
    locationLabel: "Karsana, Abuja, FCT",
    locationArea: "Karsana",
    documentation: "FCDA Certificate of Occupancy (C of O)",
    features: [
      "Stable Power Supply",
      "Recreation Centre",
      "Water Supply",
      "Perimeter Fencing",
      "Good Road Network",
    ],
    plots: [
      { size: "500 SQM", price: "₦20M" },
      { size: "300 SQM", price: "₦15M" },
      { size: "200 SQM", price: "₦12M" },
      { size: "150 SQM", price: "₦10M" },
    ],
    startingPrice: "₦10M",
    mapArea: "Karsana, Abuja, FCT, Nigeria",
    mapStatus: "area",
    image: "/images/karsana-phase-2-gallery-1.jpg",
  },
  {
    slug: "katampe-extension",
    name: "Katampe Extension",
    offerLabel: "Land for Sale",
    description: "A premium address for living and investment.",
    locationLabel: "Katampe Extension, Abuja, FCT",
    locationArea: "Katampe Extension",
    documentation:
      "FCDA Certificate of Occupancy; Secure Title Documentation",
    features: [
      "FCDA Certificate of Occupancy",
      "Secure Title Documentation",
      "Stable Power Supply",
      "Water Supply",
      "Recreation Centre",
      "Perimeter Fencing",
      "Good Road Network",
    ],
    plots: [
      { size: "1,000 SQM", price: "₦75M" },
      { size: "750 SQM", price: "₦57M" },
      { size: "500 SQM", price: "₦40M" },
      { size: "300 SQM", price: "₦25M" },
      { size: "200 SQM", price: "₦18M" },
      { size: "150 SQM", price: "₦15M" },
    ],
    startingPrice: "₦15M",
    mapArea: "Katampe Extension, Abuja, FCT, Nigeria",
    mapStatus: "area",
    image: "/images/katampe-extension-gallery-1.jpg",
  },
];

export const getPropertyBySlug = (slug: string) =>
  properties.find((p) => p.slug === slug);