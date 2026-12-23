"use client";

import { useEffect, useState } from "react";

/** Announces a CSS-only picker change to screen readers. The panels themselves work without this. */
export function ChoiceAnnounce({
  rootId,
  name,
  labels,
}: {
  rootId: string;
  name: string;
  labels: Record<string, string>;
}) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    const onChange = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement) || target.name !== name) return;
      const label = labels[target.id];
      if (label) setMessage(label);
    };
    root.addEventListener("change", onChange);
    return () => root.removeEventListener("change", onChange);
  }, [rootId, name, labels]);

  return <p className="sr-only" aria-live="polite">{message}</p>;
}
