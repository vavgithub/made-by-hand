import Botanical from "@/components/Botanical";

const tones = {
  rose: "bg-rose",
  sage: "bg-sage",
  ivory: "bg-beige",
  mist: "bg-mist",
  burgundy: "bg-burgundy",
} as const;

type ColorPlateProps = {
  tone: keyof typeof tones;
  label: string;
  className?: string;
};

export default function ColorPlate({
  tone,
  label,
  className = "",
}: ColorPlateProps) {
  return (
    <div
      className={`relative grid aspect-[3/4] place-items-center overflow-hidden ${tones[tone]} ${className}`}
    >
      <Botanical
        light={tone === "burgundy"}
        className="h-[46%] w-auto opacity-70"
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}
