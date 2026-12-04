import type { Metadata } from "next";
import PolicyArticle from "@/components/PolicyArticle";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Made by Hand will handle personal information, once the shop is open.",
};

export default function PrivacyPage() {
  return (
    <PolicyArticle eyebrow="Your details." title="Privacy policy">
      <p>
        A full privacy notice will be published before the shop takes orders or
        the mailing list begins to store addresses.
      </p>
      <p>
        The note form and the newsletter form on this site do not keep what you
        type. Nothing is sent on.
      </p>
    </PolicyArticle>
  );
}
