import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/sections/PageHeader";
import ContactForm from "@/components/sections/ContactForm";
import StoreInfo from "@/components/sections/StoreInfo";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Have a question about a product, a bulk order, or event platters? Send Casula Central Fresh a note — we usually reply the same day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Have a question? Send us a note"
        intro="After a specific item, a bulk order, or platters for an event? Ask away — we usually reply same day. This form is for enquiries only; we don't take payments online."
      />
      <section className="section">
        <Container>
          <ContactForm />
        </Container>
      </section>
      <section className="section bg-cream-2">
        <Container>
          <StoreInfo />
        </Container>
      </section>
    </>
  );
}
