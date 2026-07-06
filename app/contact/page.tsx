import type { Metadata } from "next";
import ContactView from "@/components/views/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a private appointment or reach the Tifa Fashion team. Boutiques in Milan, Paris, and Ho Chi Minh City.",
};

export default function ContactPage() {
  return <ContactView />;
}
