import LaunchCategoryPage, {
  categoryMetadata,
} from "@/components/LaunchCategory";

export const metadata = categoryMetadata("bags");

export default function GiftBagsPage() {
  return <LaunchCategoryPage category="bags" />;
}
