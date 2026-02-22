import { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Gallery | Nexus Grand Hotel & Suites",
  description: "View the visual splendor of Nexus Grand Hotel & Suites through our curated gallery of rooms, dining, and amenities.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
