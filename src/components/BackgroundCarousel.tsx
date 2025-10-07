"use client";

import { useEffect, useState } from "react";

const slides = [
  { id: 1, color: "bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500" },
  { id: 2, color: "bg-gradient-to-br from-rose-400 via-orange-400 to-amber-400" },
  { id: 3, color: "bg-gradient-to-br from-sky-400 via-cyan-400 to-teal-500" },
];

export default function BackgroundCarousel({ className = "" }: { className?: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`absolute inset-0 -z-10 overflow-hidden ${className}`} aria-hidden>
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${s.color} ${i === index ? "opacity-100" : "opacity-0"}`}
          style={{ transitionProperty: "opacity" }}
        />
      ))}
      <div className="absolute inset-0 bg-black/20 mix-blend-multiply -z-0" />
    </div>
  );
}
