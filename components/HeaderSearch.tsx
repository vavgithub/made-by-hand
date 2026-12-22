"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { formatMoney, type Money, type ProductImage } from "@/lib/shopify";

type SearchHit = {
  handle: string;
  title: string;
  price: Money;
  image: ProductImage | null;
};

export default function HeaderSearch({
  onClose,
}: {
  onClose: () => void;
}) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">(
    "idle",
  );

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const needle = query.trim();
    if (!needle) return;

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setStatus("loading");
      void fetch(`/api/search?q=${encodeURIComponent(needle)}`, {
        signal: controller.signal,
      })
        .then(async (response) => {
          if (!response.ok) throw new Error("Search failed");
          const data = (await response.json()) as { products: SearchHit[] };
          setHits(data.products);
          setStatus("ready");
        })
        .catch((cause: unknown) => {
          if (cause instanceof DOMException && cause.name === "AbortError") {
            return;
          }
          setHits([]);
          setStatus("error");
        });
    }, 180);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query]);

  const visibleHits = query.trim() ? hits : [];
  const visibleStatus = query.trim() ? status : "idle";

  return (
    <div className="site-header-search">
      <div className="site-header-bar site-header-bar-search">
        <label htmlFor={inputId} className="sr-only">
          Search the shop
        </label>
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search cushions and gift bags"
          className="site-header-search-input"
          autoComplete="off"
        />
        <button
          type="button"
          className="site-header-close"
          onClick={onClose}
        >
          Close
        </button>
      </div>

      <div
        className="site-header-results"
        role="region"
        aria-live="polite"
        aria-label="Search results"
      >
        {visibleStatus === "loading" ? <p>Searching.</p> : null}
        {visibleStatus === "error" ? <p>Search is unavailable just now.</p> : null}
        {visibleStatus === "ready" && visibleHits.length === 0 ? (
          <p>Nothing matched that search.</p>
        ) : null}
        {visibleHits.length > 0 ? (
          <ul>
            {visibleHits.map((hit) => (
              <li key={hit.handle}>
                <Link
                  href={`/products/${hit.handle}`}
                  className="site-header-result"
                  onClick={onClose}
                >
                  <span>{hit.title}</span>
                  <span className="tabular-nums">{formatMoney(hit.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
