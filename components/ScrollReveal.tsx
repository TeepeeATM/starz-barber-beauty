"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ScrollReveal({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      element.dataset.fade = "visible";
      observer.disconnect();
    }, { threshold: 0.12 });

    element.dataset.fade = "pending";
    observer.observe(element);

    return () => {
      observer.disconnect();
      delete element.dataset.fade;
    };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
