"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function GalleryEffects() {
  const pathname = usePathname();
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".gallery-card"));
    let observer: IntersectionObserver | null = null;
    if (reduced) {
      cards.forEach((c) => c.classList.add("is-in"));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.filter((e) => e.isIntersecting).forEach((entry, i) => {
            const el = entry.target as HTMLElement;
            el.style.setProperty("--gallery-delay", `${Math.min(i, 8) * 50}ms`);
            el.classList.add("is-in");
            observer?.unobserve(el);
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
      );
      cards.forEach((c) => observer?.observe(c));
    }
    const onMove = (event: PointerEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>(".gallery-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    if (fine && !reduced) document.addEventListener("pointermove", onMove, { passive: true });
    const heading = document.querySelector<HTMLElement>("h1[data-gallery-title]");
    if (heading && !heading.dataset.split) {
      heading.dataset.split = "1";
      const words = (heading.textContent || "").trim().split(/\s+/);
      heading.textContent = "";
      words.forEach((word, i) => {
        const span = document.createElement("span");
        span.className = "gallery-word";
        span.style.setProperty("--i", String(i));
        span.textContent = word;
        heading.appendChild(span);
        if (i < words.length - 1) heading.appendChild(document.createTextNode(" "));
      });
    }
    return () => {
      observer?.disconnect();
      document.removeEventListener("pointermove", onMove);
    };
  }, [pathname]);
  return null;
}
