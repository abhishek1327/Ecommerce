"use client";

export default function LineChart({ width = 600, height = 220 }: { width?: number; height?: number }) {
  const data = [10, 35, 25, 60, 45, 80, 70, 95, 85];
  const max = Math.max(...data);
  const padding = 20;
  const stepX = (width - padding * 2) / (data.length - 1);

  const points = data
    .map((d, i) => {
      const x = padding + i * stepX;
      const y = height - padding - (d / max) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`}>
      <polyline points={points} fill="none" stroke="#0ea5e9" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
      {data.map((d, i) => {
        const x = padding + i * stepX;
        const y = height - padding - (d / max) * (height - padding * 2);
        return <circle key={i} cx={x} cy={y} r={3.5} fill="#0369a1" />;
      })}
    </svg>
  );
}
