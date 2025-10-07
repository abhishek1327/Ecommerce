"use client";

export default function PieChart({ size = 180 }: { size?: number }) {
  // static example slices
  const slices = [50, 30, 20];
  const total = slices.reduce((a, b) => a + b, 0);
  let angle = -90; // start at top

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="mx-auto">
      {slices.map((s, i) => {
        const portion = (s / total) * 360;
        const large = portion > 180 ? 1 : 0;
        const r = size / 2 - 2;
        const cx = size / 2;
        const cy = size / 2;
        const start = angle;
        const end = angle + portion;
        const startRad = (start * Math.PI) / 180;
        const endRad = (end * Math.PI) / 180;
        const x1 = cx + r * Math.cos(startRad);
        const y1 = cy + r * Math.sin(startRad);
        const x2 = cx + r * Math.cos(endRad);
        const y2 = cy + r * Math.sin(endRad);
        angle += portion;
        const colors = ["#6366f1", "#f97316", "#06b6d4"];

        const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
        return <path key={i} d={d} fill={colors[i % colors.length]} stroke="#fff" strokeWidth={1} />;
      })}
    </svg>
  );
}
