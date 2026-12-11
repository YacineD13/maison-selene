
"use client";

import { useEffect } from "react";

export default function HomeAnimations() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".home-reveal, .home-reveal-left, .home-reveal-right, .home-zoom"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return null;
}
