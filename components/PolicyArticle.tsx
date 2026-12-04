type PolicyArticleProps = {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
};

export default function PolicyArticle({
  eyebrow,
  title,
  children,
}: PolicyArticleProps) {
  return (
    <main>
      <header className="mx-auto max-w-2xl px-6 pt-16 pb-6 text-center sm:pt-20">
        <p className="script-accent">{eyebrow}</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">{title}</h1>
      </header>
      <div className="mx-auto flex max-w-2xl flex-col gap-6 px-6 pb-24 text-center text-lg leading-relaxed">
        {children}
      </div>
    </main>
  );
}
