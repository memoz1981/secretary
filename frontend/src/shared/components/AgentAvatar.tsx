/** The operator on the line, drawn rather than photographed.
 *
 * Inline SVG on purpose: it inherits the active theme's accent tokens, so the avatar stays
 * legible on all five palettes instead of being a fixed-color asset that looks pasted on in
 * four of them. It also keeps the app free of binary assets.
 *
 * Two silhouettes: a female operator with a shoulder-length bob and a fringe, a male one with
 * broader shoulders and short hair. Hair in the darker accent so it reads against the head. */
export function AgentAvatar({
  size = 104,
  className = "agent-avatar",
  gender = "female",
  name = "Lamiya",
}: {
  size?: number;
  className?: string;
  gender?: "female" | "male";
  name?: string;
}) {
  const female = gender === "female";

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 96 96"
      role="img"
      aria-label={name}
      style={{ width: size, height: size }}
    >
      <circle cx="48" cy="48" r="48" fill="var(--color-accent-subtle)" />
      {/* Shoulders first, so the head overlaps them and reads as a bust rather than a floating
          circle. A little broader for the male figure. */}
      {/* A shoulder-length bob, drawn before the shoulders so they sit over it and its ends
          flare out either side. */}
      {female && (
        <path
          d="M30 46C30 32 38 26 48 26S66 32 66 46C66 54 68 58 70 60C64 62 58 60 56 57H40C38 60 32 62 26 60C28 58 30 54 30 46Z"
          fill="var(--color-accent-hover)"
        />
      )}
      <path d={female ? "M26 78a22 22 0 0 1 44 0z" : "M23 78a25 23 0 0 1 50 0z"} fill="var(--color-accent)" />
      {/* A slightly smaller head for the female figure, so the hair shows around it. */}
      <circle cx="48" cy={female ? 43 : 42} r={female ? 13 : 14} fill="var(--color-accent)" />
      {female ? (
        // A soft fringe, swept from the left.
        <path
          d="M35 42C35 33 40 29 48 29C56 29 61 33 61 42C59 37 54 33 47 33C42 33 38 37 35 42Z"
          fill="var(--color-accent-hover)"
        />
      ) : (
        // Short hair: a cap ending just above the ears.
        <path d="M34 40a14 14 0 0 1 28 0q-2-4-6-4.5q-8-1.5-16 0q-4 .5-6 4.5z" fill="var(--color-accent-hover)" />
      )}
      {/* Headset — the one detail that says "answers the phone" without a caption. */}
      <path
        d="M30 42a18 18 0 0 1 36 0"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect x="25.5" y="39" width="7.5" height="13" rx="3.75" fill="var(--color-accent)" />
      <rect x="63" y="39" width="7.5" height="13" rx="3.75" fill="var(--color-accent)" />
      <path
        d="M66.5 52.5v3a6 6 0 0 1-6 6h-1.5"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="2.75"
        strokeLinecap="round"
      />
      <circle cx="57.5" cy="61.5" r="2.75" fill="var(--color-accent)" />
    </svg>
  );
}
