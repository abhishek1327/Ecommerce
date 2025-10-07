"use client";

export default function IndiaMap({ width = 800, height = 300 }: { width?: number; height?: number }) {
  // Simple placeholder polygon representing india-like silhouette (not geographically accurate)
  const path = "M50,200 L120,140 L160,150 L200,120 L260,130 L300,100 L360,110 L420,80 L480,110 L540,140 L600,120 L650,160 L620,200 L560,220 L480,210 L420,230 L360,220 L300,240 L220,240 L150,220 Z";

  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} className="mx-auto">
      <rect width="100%" height="100%" fill="#f8fafc" />
      <path d={path} fill="#f97316" stroke="#c2410c" strokeWidth={2} transform="scale(0.95,0.9) translate(10,20)" />
    </svg>
  );
}
