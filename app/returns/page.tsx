import type { Metadata } from "next";
import PolicyArticle from "@/components/PolicyArticle";

export const metadata: Metadata = {
  title: "Returns & exchanges",
  description: "Returns for Made by Hand will be confirmed before the shop opens.",
};

export default function ReturnsPage() {
  return (
    <PolicyArticle eyebrow="If something is not right." title="Returns & exchanges">
      <p>
        A returns window, the condition pieces should be in, and how an
        exchange works will be written here before anything is sold.
      </p>
      <p>Until that note is published, please do not assume a return is possible.</p>
    </PolicyArticle>
  );
}
