import { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | Nexus Grand Hotel & Suites",
  description: "Get in touch with Nexus Grand Hotel & Suites in Victoria Island, Lagos. Contact our reservations team or concierge for a seamless experience.",
};

export default function ContactPage() {
  return <ContactClient />;
}
