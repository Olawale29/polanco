"use client";

import type { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

/** Labeled text input, styled to match the site's hairline/serif language. */
export function Field({ label, id, ...inputProps }: Props) {
  return (
    <label className="field" htmlFor={id}>
      <span className="field__label label text-ink-soft">{label}</span>
      <input id={id} className="field__input" {...inputProps} />
    </label>
  );
}
