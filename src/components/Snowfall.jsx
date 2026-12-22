// Qishki / Yangi yil bezaklari: Header ostidagi yorqin chiroqlar shodasi va yorqin qor parchalari
const bulbs = [
  '#ff3b30', '#ffd60a', '#30d158', '#00d4ff', '#bf5af2',
  '#ff3b30', '#ffd60a', '#30d158', '#00d4ff', '#ff2d55',
  '#ffd60a', '#30d158', '#00d4ff', '#ff6b00', '#ff3b30',
  '#ffd60a', '#30d158', '#00d4ff',
];

const flakes = Array.from({ length: 32 }, (_, i) => ({
  id: i,
  left: `${(i * 3.1 + (i % 5) * 1.4) % 100}%`,
  size: 13 + (i % 4) * 5,
  duration: 7.5 + (i % 6) * 2,
  delay: -(i * 0.65),
  opacity: 0.72 + (i % 3) * 0.12,
}));

export function ChristmasLights() {
  return (
    <div className="pointer-events-none relative h-8 w-full overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 1200 36" width="100%" height="32" preserveAspectRatio="none" className="h-full w-full">
        <path
          d="M0,4 Q66,24 133,6 T266,6 T400,6 T533,6 T666,6 T800,6 T933,6 T1066,6 T1200,4"
          fill="none"
          stroke="var(--color-line)"
          strokeWidth="2.2"
        />
        {bulbs.map((color, i) => {
          const x = 33 + i * 66;
          const y = i % 2 === 0 ? 16 : 14;
          return (
            <g key={x} className="xmas-bulb" style={{ animationDelay: `${(i % 4) * 0.35}s` }}>
              <rect x={x - 2.5} y={y - 5} width="5" height="5" rx="1" fill="#475569" />
              <circle cx={x} cy={y + 5} r="10" fill={color} opacity="0.45" />
              <circle cx={x} cy={y + 5} r="6.5" fill={color} opacity="0.7" />
              <ellipse cx={x} cy={y + 5} rx="4.2" ry="6" fill={color} />
              <ellipse cx={x - 1.2} cy={y + 3} rx="1.3" ry="2.2" fill="#ffffff" opacity="0.85" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function Snowfall() {
  return (
    <div className="snowfall-layer pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
          </svg>
        </span>
      ))}
    </div>
  );
}
