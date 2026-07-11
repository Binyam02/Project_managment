import './Chart.css';

export interface ChartData {
  label: string; // e.g., month name
  value: number; // numeric metric
}

/**
 * Premium SVG line chart with glass‑morphism container.
 * Matches the visual language of ProjectCard and TaskCard.
 */
export const Chart = ({ data }: { data: ChartData[] }) => {
  if (!data.length) return null;

  // SVG dimensions & padding for axes
  const width = 600;
  const height = 300;
  const padding = 40;

  // Determine min/max for scaling
  const maxVal = Math.max(...data.map(d => d.value));
  const minVal = Math.min(...data.map(d => d.value));
  const yScale = (val: number) =>
    padding + ((maxVal - val) / (maxVal - minVal || 1)) * (height - 2 * padding);
  const xStep = (width - 2 * padding) / (data.length - 1);
  const xScale = (i: number) => padding + i * xStep;

  // Build polyline points string
  const points = data.map((d, i) => `${xScale(i)},${yScale(d.value)}`).join(' ');

  const gradientId = 'chartGradient';

  return (
    <div className="chart-container">
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00c6ff" />
            <stop offset="100%" stopColor="#0072ff" />
          </linearGradient>
        </defs>

        {/* Axes */}
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1"
        />
        <line
          x1={padding}
          y1={padding}
          x2={padding}
          y2={height - padding}
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1"
        />

        {/* Data line */}
        <polyline
          points={points}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {data.map((d, i) => (
          <circle
            key={i}
            cx={xScale(i)}
            cy={yScale(d.value)}
            r="4"
            fill="#fff"
            stroke={`url(#${gradientId})`}
            strokeWidth="2"
          />
        ))}

        {/* X‑axis labels */}
        {data.map((d, i) => (
          <text
            key={i}
            x={xScale(i)}
            y={height - padding + 20}
            textAnchor="middle"
            fill="#ddd"
            fontSize="10"
          >
            {d.label}
          </text>
        ))}

        {/* Y‑axis min / max labels */}
        <text
          x={padding - 10}
          y={yScale(maxVal)}
          textAnchor="end"
          fill="#ddd"
          fontSize="10"
        >
          {maxVal}
        </text>
        <text
          x={padding - 10}
          y={yScale(minVal)}
          textAnchor="end"
          fill="#ddd"
          fontSize="10"
        >
          {minVal}
        </text>
      </svg>
    </div>
  );
};
