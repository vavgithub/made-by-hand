"use client";

import Form from "next/form";
import { sortOptions, type SortValue } from "@/lib/sort";

export default function SortSelect({ value }: { value: SortValue }) {
  return (
    <Form action="/shop" scroll={false} className="flex items-center gap-3">
      <label
        htmlFor="sort"
        className="text-xs uppercase tracking-[0.16em] text-ink-soft"
      >
        Sort
      </label>
      <select
        id="sort"
        name="sort"
        defaultValue={value}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
        className="border border-sand bg-cream px-3 py-2 text-xs text-ink focus:outline-none"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="text-xs uppercase tracking-[0.16em] text-ink-soft transition-colors hover:text-clay"
      >
        Apply
      </button>
    </Form>
  );
}
