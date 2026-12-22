"use client";

import Form from "next/form";
import { sortOptions, type SortValue } from "@/lib/sort";

export default function SortSelect({ value }: { value: SortValue }) {
  return (
    <Form action="/shop" scroll={false} className="flex items-center gap-3">
      <label
        htmlFor="sort"
        className="text-sm uppercase tracking-[0.16em] text-ink-soft"
      >
        Sort
      </label>
      <select
        id="sort"
        name="sort"
        defaultValue={value}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
        className="min-h-11 border border-racing bg-cream px-3 py-2 text-base text-ink focus:outline-none"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="inline-flex min-h-11 items-center text-sm uppercase tracking-[0.16em] text-racing"
      >
        Apply
      </button>
    </Form>
  );
}
