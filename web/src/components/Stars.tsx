export default function Stars({ value, size = 14 }: { value: number; size?: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.3 && value - full < 0.8;
  const empty = 5 - full - (half ? 1 : 0);

  const Full = (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.2 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.7l5.9-.9z" />
    </svg>
  );
  const Half = (
    <svg width={size} height={size} viewBox="0 0 20 20">
      <defs>
        <linearGradient id="half-star">
          <stop offset="50%" stopColor="currentColor" />
          <stop offset="50%" stopColor="#e5e7eb" />
        </linearGradient>
      </defs>
      <path fill="url(#half-star)" d="M10 1.5l2.6 5.3 5.9.9-4.3 4.2 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.7l5.9-.9z" />
    </svg>
  );
  const Empty = (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="#e5e7eb">
      <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.2 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.7l5.9-.9z" />
    </svg>
  );

  return (
    <span className="stars" aria-label={`${value} из 5`}>
      {Array.from({ length: full }, (_, i) => <span key={`f${i}`}>{Full}</span>)}
      {half && <span>{Half}</span>}
      {Array.from({ length: empty }, (_, i) => <span key={`e${i}`}>{Empty}</span>)}
    </span>
  );
}
