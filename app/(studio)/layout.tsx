import Link from "next/link";
import StudioNav from "@/components/StudioNav";

export default function StudioLayout(props: LayoutProps<"/">) {
  return (
    <div>
      <div className="border-b rule-soft bg-linen/60">
        <div className="mx-auto max-w-6xl px-6 py-5">
          <StudioNav />
        </div>
      </div>

      {props.children}

      <section className="border-t rule-soft">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="script-accent">Ready when you are</p>
            <h2 className="mt-2 text-2xl">See what&rsquo;s on the shelf today</h2>
          </div>
          <Link
            href="/shop"
            className="bg-ink px-8 py-3.5 text-sm tracking-wide text-cream transition-colors hover:bg-clay"
          >
            Browse the shop
          </Link>
        </div>
      </section>
    </div>
  );
}
