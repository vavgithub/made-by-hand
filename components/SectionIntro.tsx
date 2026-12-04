type SectionIntroProps = {
  italic?: string;
  title: string;
  children?: React.ReactNode;
  light?: boolean;
};

export default function SectionIntro({
  italic,
  title,
  children,
  light = false,
}: SectionIntroProps) {
  return (
    <div
      className={`mx-auto max-w-2xl px-6 text-center ${light ? "text-ivory" : "text-burgundy"}`}
    >
      {italic && <p className="script-accent">{italic}</p>}
      <h2 className={`text-3xl sm:text-4xl ${italic ? "mt-4" : ""}`}>{title}</h2>
      {children && (
        <div className="mt-6 text-lg leading-relaxed">{children}</div>
      )}
    </div>
  );
}
