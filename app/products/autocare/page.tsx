import type { Metadata } from "next";
import { headers } from "next/headers";
import ProductPage from "./ProductPage";

export async function generateMetadata(): Promise<Metadata> {
  const incomingHeaders = await headers();
  const host = incomingHeaders.get("x-forwarded-host") ?? incomingHeaders.get("host") ?? "luminoire.us";
  const protocol = incomingHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const title = "Luminoire AutoCare Vacuum + Air Duster";
  const description = "19,500Pa cordless cleaning, precision air, USB-C charging and a complete accessory kit for the car, home and desk.";
  return {
    title,
    description,
    openGraph: { title, description, type: "website", images: [{ url: `${origin}/product/product-hero.png`, width: 1600, height: 750, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [`${origin}/product/product-hero.png`] },
  };
}

export default function AutoCarePage() { return <ProductPage />; }
