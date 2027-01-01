import type { MetadataRoute } from "next";
import { properties } from "@/data/properties";

const baseUrl = "https://www.mphomes.ng";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/properties",
    "/about",
    "/our-process",
    "/locations",
    "/faqs",
    "/insights",
    "/contact",
    "/book-inspection",
    "/privacy-policy",
    "/terms",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date("2027-01-01"),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const propertyPages = properties.map((property) => ({
    url: `${baseUrl}/properties/${property.slug}`,
    lastModified: new Date("2027-01-01"),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticPages, ...propertyPages];
}