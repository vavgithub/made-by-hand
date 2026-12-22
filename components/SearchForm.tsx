import Form from "next/form";

export default function SearchForm({
  initialQuery = "",
}: {
  initialQuery?: string;
}) {
  return (
    <Form
      action="/search"
      className="flex w-full max-w-md items-center border border-sand bg-cream"
    >
      <label htmlFor="site-search" className="sr-only">
        Search the shop
      </label>
      <input
        id="site-search"
        name="q"
        type="search"
        defaultValue={initialQuery}
        placeholder="Search cushions, bags, cloth…"
        className="min-h-11 min-w-0 flex-1 bg-transparent px-4 py-2.5 text-base placeholder:text-ink-soft/60 focus:outline-none"
      />
      <button
        type="submit"
        className="inline-flex min-h-11 shrink-0 items-center px-4 text-sm uppercase tracking-[0.16em] text-racing"
      >
        Search
      </button>
    </Form>
  );
}
