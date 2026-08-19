type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export default function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: PageHeaderProps) {
  return (
    <div className="border-b rule-soft">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <p className="script-accent">{eyebrow}</p>
        <h1 className="mt-3 max-w-2xl text-4xl leading-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </div>
  );
}
