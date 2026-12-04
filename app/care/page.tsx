import type { Metadata } from "next";
import PolicyArticle from "@/components/PolicyArticle";

export const metadata: Metadata = {
  title: "Product care",
  description: "Care for each Made by Hand piece will be printed with that piece.",
};

export default function CarePage() {
  return (
    <PolicyArticle eyebrow="Looking after cloth." title="Product care">
      <p>
        Embroidery, print and weave do not all want the same wash. Care for a
        piece will be given with that piece, once the cloth is confirmed.
      </p>
      <p>
        A single instruction for the whole house would be a guess, so it is not
        written here.
      </p>
    </PolicyArticle>
  );
}
