const candles = [
  { o: 210, c: 140, h: 120, l: 230 },
  { o: 140, c: 168, h: 126, l: 184 },
  { o: 168, c: 122, h: 108, l: 190 },
  { o: 122, c: 150, h: 104, l: 168 },
  { o: 150, c: 186, h: 138, l: 200 },
  { o: 186, c: 154, h: 140, l: 206 },
  { o: 154, c: 112, h: 96, l: 176 },
  { o: 112, c: 138, h: 92, l: 156 },
  { o: 138, c: 96, h: 78, l: 160 },
  { o: 96, c: 124, h: 74, l: 142 },
  { o: 124, c: 88, h: 70, l: 146 },
  { o: 88, c: 118, h: 68, l: 132 },
];

export function CandlestickField({ className = "" }) {
  return (
    <svg viewBox="0 0 520 300" className={className} aria-hidden="true">
      <path
        className="market-dash"
        d="M10 230 C 80 210, 120 160, 180 170 S 280 230, 340 150 S 430 80, 510 96"
        fill="none"
        stroke="#D6AE62"
        strokeOpacity="0.45"
        strokeWidth="1.25"
      />
      {candles.map((candle, index) => {
        const x = 28 + index * 40;
        const up = candle.c < candle.o;
        const top = Math.min(candle.o, candle.c);
        const height = Math.max(10, Math.abs(candle.o - candle.c));
        return (
          <g key={x} className="candle" style={{ animationDelay: `${index * 0.06}s` }}>
            <line
              x1={x + 6}
              x2={x + 6}
              y1={candle.h}
              y2={candle.l}
              stroke={up ? "#22C785" : "#C46B6B"}
              strokeOpacity="0.7"
            />
            <rect
              x={x}
              y={top}
              width="12"
              height={height}
              fill={up ? "#22C785" : "#C46B6B"}
              fillOpacity="0.8"
            />
          </g>
        );
      })}
    </svg>
  );
}
