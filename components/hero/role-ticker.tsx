"use client";

import { useEffect, useState } from "react";

const roles = ["Founder", "Builder", "Lifter", "Footballer", "Son", "Brother", "Humble"];

export function RoleTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % roles.length), 1900);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="role-ticker">
      <span className="sr-only">{roles.join(". ")}.</span>
      <span className="role-word" key={roles[index]} aria-hidden="true">{roles[index]}.</span>
    </span>
  );
}
