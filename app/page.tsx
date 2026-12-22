import HomeHeroPanel from "@/components/HomeHeroPanel";

export default function Home() {
  return (
    <main className="bg-white text-black">
      <div className="home-heroes">
        <HomeHeroPanel
          href="/shop/cushion-covers"
          imageSrc="/home/cushion-lifestyle.webp"
          imageAlt="White cushion with black piping and an embroidered dachshund, resting on a cream sofa"
          heading={["CUSHIONS FOR", "EVERY HOUSE"]}
          tone="light"
          crop="cushion"
          eager
        />
        <HomeHeroPanel
          href="/shop/gift-bags"
          imageSrc="/home/gift-bags-desktop.webp"
          imageSrcMobile="/home/gift-bags-mobile.webp"
          imageAlt="Two embroidered gift bags on a wooden table, one with a butterfly and one with lavender"
          heading={["GIFT BAGS FOR", "EVERY HOUSE"]}
          tone="dark"
          crop="bags"
        />
      </div>
    </main>
  );
}
