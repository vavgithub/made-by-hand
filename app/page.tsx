import HomeHeroPanel from "@/components/HomeHeroPanel";

export default function Home() {
  return (
    <main className="bg-white text-black">
      <div className="home-heroes">
        <HomeHeroPanel
          href="/shop/cushion-covers"
          imageSrc="/home/cushion-lifestyle.webp"
          imageAlt="Record player and two embroidered cushions, one with a dachshund and one with a bunny, on a wooden table"
          heading={["CUSHIONS FOR", "EVERY HOUSE"]}
          tone="light"
          crop="cushion"
          eager
          video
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
