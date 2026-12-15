import { useEffect, useState } from "react";
import { portfolio } from "../data/portfolio";

const storageKey = "sandeep-portfolio-visitor";

export function VisitorCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const { namespace, key } = portfolio.visitors;
    const base = `https://abacus.jasoncameron.dev`;
    const path = `${encodeURIComponent(namespace)}/${encodeURIComponent(key)}`;
    const seen = window.localStorage.getItem(storageKey) === "1";
    const endpoint = seen ? `${base}/get/${path}` : `${base}/hit/${path}`;

    let cancelled = false;
    fetch(endpoint)
      .then((response) => {
        if (!response.ok) throw new Error("counter unavailable");
        return response.json() as Promise<{ value?: number }>;
      })
      .then((body) => {
        if (cancelled || typeof body.value !== "number") return;
        if (!seen) window.localStorage.setItem(storageKey, "1");
        setCount(body.value);
      })
      .catch(() => {
        if (!cancelled) setCount(null);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <p className="text-sm text-mist" aria-live="polite">
      {count === null ? "Visitors" : `${count.toLocaleString()} ${count === 1 ? "visitor" : "visitors"}`}
    </p>
  );
}
