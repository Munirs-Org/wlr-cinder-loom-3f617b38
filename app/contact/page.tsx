import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactForm from "../components/contact-form";
import ContactServiceArea from "../components/contact-service-area";

export const metadata: Metadata = {
  title: "Contact Cinder & Loom by Cinder & Loom - Solutions",
  description:
    "Discover contact cinder & loom with Cinder & Loom. Featuring verified standards and dedicated client care in Los Angeles. Call our team now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
      <ContactServiceArea />
    </>
  );
}
