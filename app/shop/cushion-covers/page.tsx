import LaunchCategoryPage, {
  categoryMetadata,
} from "@/components/LaunchCategory";

export const metadata = categoryMetadata("cushions");

export default function CushionCoversPage() {
  return <LaunchCategoryPage category="cushions" />;
}
