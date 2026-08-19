"use client";

import { useEffect, useMemo, useState } from "react";

export function StreamText({
  text,
  interval = 22,
  onProgress,
  onDone,
}: {
  text: string;
  interval?: number;
  onProgress?: () => void;
  onDone?: () => void;
}) {
  const units = useMemo(() => Array.from(text), [text]);
  const [count, setCount] = useState(0);

  useEffect(() => setCount(0), [text]);

  useEffect(() => {
    if (count >= units.length) {
      onDone?.();
      return;
    }
    const timer = window.setTimeout(() => {
      setCount((value) => Math.min(value + 1, units.length));
      onProgress?.();
    }, interval);
    return () => window.clearTimeout(timer);
  }, [count, interval, onDone, onProgress, units.length]);

  return <>{units.slice(0, count).join("")}</>;
}
