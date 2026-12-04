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
    <header className="mx-auto max-w-2xl px-6 pt-16 pb-6 text-center sm:pt-20">
      <p className="script-accent">{eyebrow}</p>
      <h1 className="mt-4 text-4xl sm:text-5xl">{title}</h1>
      {description && (
        <p className="mt-6 text-lg leading-relaxed">{description}</p>
      )}
      {children && <div className="mt-8">{children}</div>}
    </header>
  );
}
