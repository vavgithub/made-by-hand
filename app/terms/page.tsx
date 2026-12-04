import type { Metadata } from "next";
import PolicyArticle from "@/components/PolicyArticle";

export const metadata: Metadata = {
  title: "Terms & conditions",
  description: "Terms for shopping with Made by Hand will be published before the shop opens.",
};

export default function TermsPage() {
  return (
    <PolicyArticle eyebrow="The agreement." title="Terms & conditions">
      <p>
        Terms of sale will be published before you can place an order. They
        will cover the contract, the price you are shown, and what happens if
        a piece cannot be supplied.
      </p>
      <p>This page is a placeholder, not those terms.</p>
    </PolicyArticle>
  );
}
