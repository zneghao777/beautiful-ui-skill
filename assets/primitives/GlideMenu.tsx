"use client";

import {
  useCallback,
  useRef,
  useState,
  type FocusEvent,
  type HTMLAttributes,
  type PointerEvent,
} from "react";

type GlideMenuProps = HTMLAttributes<HTMLDivElement> & {
  rowSelector?: string;
  highlightClassName?: string;
};

export default function GlideMenu({
  rowSelector = "[data-menu-row]",
  highlightClassName = "inset-x-0 rounded-[6px] bg-hover",
  className = "",
  children,
  ...props
}: GlideMenuProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [highlight, setHighlight] = useState({ top: 0, height: 0, opacity: 0 });

  const place = useCallback((target: Element | null) => {
    const root = rootRef.current;
    const row = target?.closest(rowSelector);
    if (!root || !row || !root.contains(row)) return;
    const rootBounds = root.getBoundingClientRect();
    const rowBounds = row.getBoundingClientRect();
    setHighlight({
      top: rowBounds.top - rootBounds.top,
      height: rowBounds.height,
      opacity: 1,
    });
  }, [rowSelector]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => place(event.target as Element);
  const handleFocus = (event: FocusEvent<HTMLDivElement>) => place(event.target as Element);

  return (
    <div
      ref={rootRef}
      className={`relative ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHighlight((value) => ({ ...value, opacity: 0 }))}
      onFocusCapture={handleFocus}
      {...props}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute z-0 transition-[top,height,opacity] duration-200 ${highlightClassName}`}
        style={{
          top: highlight.top,
          height: highlight.height,
          opacity: highlight.opacity,
          transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)",
        }}
      />
      {children}
    </div>
  );
}
