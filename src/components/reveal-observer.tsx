"use client";

import { useEffect } from "react";

const selector = ".reveal:not(.is-in), .curtain:not(.is-in)";

/** One observer for every .reveal and .curtain, including ones rendered later. */
export function RevealObserver() {
  useEffect(() => {
    // A clipped curtain reports no visible area, so watch its parent instead.
    const targets = new Map<Element, Set<Element>>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        targets.get(e.target)?.forEach((el) => el.classList.add("is-in"));
        targets.delete(e.target);
        io.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    const scan = () => document.querySelectorAll(selector).forEach((el) => {
      const t = el.classList.contains("curtain") ? el.parentElement ?? el : el;
      const set = targets.get(t) ?? new Set<Element>();
      targets.set(t, set.add(el));
      io.observe(t);
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
