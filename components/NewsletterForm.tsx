"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className="mx-auto mt-8 max-w-md italic">
        Thank you. The list opens with the collection, so this address has not
        been kept.
      </p>
    );
  }

  return (
    <form
      className="mx-auto mt-10 flex max-w-md flex-col items-center gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        setDone(true);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email address"
        autoComplete="email"
        className="w-full border-b border-ivory/40 bg-transparent py-2 text-center text-ivory outline-none placeholder:text-ivory/55"
      />
      <button type="submit" className="italic text-lg">
        Join the list
      </button>
    </form>
  );
}
