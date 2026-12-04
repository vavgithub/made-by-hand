import type { Metadata } from "next";
import PolicyArticle from "@/components/PolicyArticle";

export const metadata: Metadata = {
  title: "Shipping & delivery",
  description: "Delivery details for Made by Hand will be published before the shop opens.",
};

export default function ShippingPage() {
  return (
    <PolicyArticle eyebrow="Before an order leaves." title="Shipping & delivery">
      <p>
        Shipping destinations, timing and charges are not settled. They will be
        published here, and shown at checkout, before the shop opens.
      </p>
      <p>Nothing on this page is a delivery promise.</p>
    </PolicyArticle>
  );
}
