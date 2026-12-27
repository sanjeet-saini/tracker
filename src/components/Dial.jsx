// A raised 3D dial: navy groove, cyan ring for the value, raised center.
export default function Dial({ value, label, children }) {
  const percent = Math.min(100, Math.max(0, value));

  return (
    <div className="neu-raised rounded-full p-3" role="img" aria-label={label}>
      <div className="neu-screen relative size-48 rounded-full">
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
          {percent > 0 && (
            <circle
              cx="50"
              cy="50"
              r="43"
              fill="none"
              stroke="#00e5ff"
              strokeWidth="6"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray={`${percent} 100`}
            />
          )}
        </svg>
        <div className="neu-raised absolute inset-7 flex flex-col items-center justify-center rounded-full">
          {children}
        </div>
      </div>
    </div>
  );
}
