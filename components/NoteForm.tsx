"use client";

import { useState } from "react";

export default function NoteForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <p className="mx-auto max-w-md text-lg italic">
        Thank you. The studio desk is not open yet, so this note stays on the
        page and has not been sent.
      </p>
    );
  }

  return (
    <form
      className="mx-auto flex max-w-md flex-col gap-6 text-left"
      method="post"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <label className="flex flex-col gap-2">
        <span className="text-sm tracking-[0.14em] uppercase">Name</span>
        <input
          name="name"
          required
          className="border-b border-burgundy/25 bg-transparent py-2 outline-none"
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm tracking-[0.14em] uppercase">Email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="border-b border-burgundy/25 bg-transparent py-2 outline-none"
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm tracking-[0.14em] uppercase">Note</span>
        <textarea
          name="note"
          required
          rows={4}
          className="border-b border-burgundy/25 bg-transparent py-2 outline-none"
        />
      </label>
      <button type="submit" className="self-center italic text-lg">
        Leave a note
      </button>
    </form>
  );
}
