import Link from "next/link";
import ColorPlate from "@/components/ColorPlate";
import NewsletterForm from "@/components/NewsletterForm";
import ProductPhoto from "@/components/ProductPhoto";
import ProductCard from "@/components/ProductCard";
import QuietLink from "@/components/QuietLink";
import SectionIntro from "@/components/SectionIntro";
import { getProducts } from "@/lib/shopify";

const categories = [
  {
    href: "/shop/cushion-covers",
    title: "Cushion covers",
    italic: "For the sofa, the bed, the quiet chair.",
  },
  {
    href: "/shop/gift-bags",
    title: "Gift bags",
    italic: "Cloth, in place of paper.",
    alt: "A cushion cover, standing in until gift bag photography is ready",
  },
];

const details = [
  {
    tone: "rose" as const,
    title: "Hand embroidery",
    body: "Botanical stitches, worked so the cloth still feels soft in the hand.",
  },
  {
    tone: "mist" as const,
    title: "Block and bloom",
    body: "Traditional hand-block printing, kept delicate rather than loud.",
  },
  {
    tone: "ivory" as const,
    title: "Edges",
    body: "Borders, piping and finishing that you notice only up close.",
  },
  {
    tone: "burgundy" as const,
    title: "Cloth",
    body: "Fine cotton, cotton-linen and the weaves still being chosen for each piece.",
  },
];

export default async function Home() {
  const products = await getProducts({ first: 3 });

  return (
    <main>
      <section className="on-burgundy relative flex min-h-screen flex-col items-center justify-center bg-burgundy px-6 text-center text-ivory">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, transparent 0 18%, rgba(247,244,239,0.45) 18.4% 18.6%, transparent 19%), radial-gradient(circle at 78% 70%, transparent 0 12%, rgba(247,244,239,0.35) 12.4% 12.6%, transparent 13%)",
          }}
        />
        <div className="relative max-w-3xl pt-24">
          <h1 className="text-4xl leading-tight sm:text-6xl">
            Linen for every house
          </h1>
          <p className="script-accent mt-6 text-ivory">
            Beautifully crafted for everyday living.
          </p>
          <QuietLink href="/shop" light className="mt-10 inline-block text-lg">
            Shop the collection
          </QuietLink>
        </div>
      </section>

      <section className="bg-ivory px-6 py-28 sm:py-32">
        <SectionIntro
          italic="A little more beauty in the everyday."
          title="Home textiles, made by hand"
        >
          <p>
            Made by Hand is a house for cushion covers and fabric gift bags,
            and for the textiles that will follow. The work sits between
            traditional cloth craft and a home that is lived in every day.
          </p>
        </SectionIntro>
      </section>

      <section className="bg-beige px-6 py-24 sm:py-28">
        <SectionIntro
          italic="What is here now."
          title="Shop the collection"
        >
          <p>
            Two beginnings. Cushion covers, and gift bags sewn from cloth.
            Bedding, table linens and the rest of the house will come later.
            They are not for sale yet.
          </p>
        </SectionIntro>

        <ul className="mx-auto mt-16 grid max-w-4xl gap-x-16 gap-y-14 sm:grid-cols-2">
          {categories.map((category) => (
            <li key={category.href} className="text-center">
              <Link href={category.href} className="group block text-navy">
                <ProductPhoto
                  sizes="(min-width: 640px) 40vw, 90vw"
                  {...("alt" in category ? { alt: category.alt } : {})}
                />
                <h3 className="mt-6 text-lg">{category.title}</h3>
                <p className="mt-2 italic">{category.italic}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ivory px-6 py-28">
        <SectionIntro italic="Signature pieces." title="Featured">
          <p>
            {products.length > 0
              ? "A short edit from the pieces currently in the shop."
              : "The first pieces are being finished. When they are ready, they will sit here."}
          </p>
        </SectionIntro>

        {products.length > 0 ? (
          <ul className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-x-14 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <li key={product.id}>
                <ProductCard product={product} eager={index === 0} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-12 text-center">
            <QuietLink href="/shop" className="text-lg">
              Visit the shop
            </QuietLink>
          </div>
        )}
      </section>

      <section className="bg-ivory px-6 pb-28">
        <SectionIntro
          italic="Luxury, felt as much as seen."
          title="The art of feeling at home"
        >
          <p>
            The pleasure of a house is often tactile. Softness under the hand,
            a border you notice later, cloth that is quiet in the room and
            particular up close. Made by Hand is interested in that kind of
            attention, and in objects kept for years rather than a season.
          </p>
          <QuietLink href="/our-story" className="mt-8 inline-block text-lg">
            Our story
          </QuietLink>
        </SectionIntro>
      </section>

      <section className="on-burgundy bg-burgundy px-6 py-28 text-center text-ivory">
        <p className="script-accent">Thoughtfully made. Beautifully lived.</p>
        <p className="mt-8 text-sm tracking-[0.18em] uppercase">Made by Hand</p>
      </section>

      <section className="bg-ivory px-6 py-28">
        <SectionIntro italic="Up close." title="The details">
          <p>
            Embroidery, print, borders and cloth. Specifications for each piece
            will be published with it. Nothing here is a claim about thread
            count or a finished mill.
          </p>
        </SectionIntro>
        <ul className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
          {details.map((detail) => (
            <li key={detail.title} className="text-center">
              {detail.title === "Hand embroidery" ? (
                <ProductPhoto sizes="(min-width: 1024px) 22vw, 45vw" />
              ) : (
                <ColorPlate tone={detail.tone} label={detail.title} />
              )}
              <h3 className="mt-5 text-sm sm:text-base">{detail.title}</h3>
              <p className="mt-3 text-base leading-relaxed">{detail.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <QuietLink href="/craftsmanship" className="text-lg">
            On craftsmanship
          </QuietLink>
        </div>
      </section>

      <section className="bg-ivory px-6 pb-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <ProductPhoto sizes="(min-width: 1024px) 45vw, 90vw" />
          <div className="text-center lg:text-left">
            <p className="script-accent">In the room.</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">Lived with, not displayed</h2>
            <p className="mt-6 text-lg leading-relaxed">
              Cushions on a sofa that is actually sat on. A gift bag used again.
              The pieces are meant for rooms with daylight, books and ordinary
              afternoons, not for a set that is never touched.
            </p>
            <QuietLink href="/shop" className="mt-8 inline-block text-lg">
              Shop the collection
            </QuietLink>
          </div>
        </div>
      </section>

      <section className="bg-beige px-6 py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="text-center lg:order-2 lg:text-left">
            <p className="script-accent">To give, or to keep.</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">The art of gifting</h2>
            <p className="mt-6 text-lg leading-relaxed">
              A cushion cover or a cloth gift bag can be the present, or the
              way a present arrives. Packaging is being composed around
              burgundy, ivory and the wordmark. The exact box is not final.
            </p>
            <QuietLink href="/gifting" className="mt-8 inline-block text-lg">
              On gifting
            </QuietLink>
          </div>
          <ColorPlate
            tone="burgundy"
            label="A burgundy plate for the gifting story"
            className="lg:order-1"
          />
        </div>
      </section>

      <section className="on-burgundy bg-burgundy px-6 py-28 text-center text-ivory">
        <SectionIntro
          light
          italic="A note, now and then."
          title="The list"
        >
          <p>
            New collections, stories and the occasional quiet idea for the
            house. The list itself opens with the shop.
          </p>
        </SectionIntro>
        <NewsletterForm />
      </section>
    </main>
  );
}
