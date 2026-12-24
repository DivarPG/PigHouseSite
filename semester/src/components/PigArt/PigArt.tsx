export function PigArt({
  width,
  className = "",
}: {
  width?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 220"
      width={width}
      className={"pig-art " + className}
    >
      <g
        fill="var(--inverse-primary)"
        stroke="var(--inverse-primary)"
        strokeLinejoin="round"
        strokeWidth="12"
      >
        <polygon points="55,75 50,25 100,45" />
        <polygon points="185,75 190,25 140,45" />
      </g>
      <ellipse
        fill="var(--primary-container)"
        cx="120"
        cy="120"
        rx="85"
        ry="80"
      />
      <g fill="var(--inverse-primary)" opacity="0.6">
        <circle cx="62" cy="138" r="13" />
        <circle cx="178" cy="138" r="13" />
      </g>
      <g fill="var(--on-primary-container)">
        <circle cx="88" cy="105" r="8" />
        <circle cx="152" cy="105" r="8" />
      </g>
      <ellipse
        fill="var(--inverse-primary)"
        cx="120"
        cy="140"
        rx="40"
        ry="29"
      />
      <g fill="var(--on-primary-container)">
        <ellipse cx="107" cy="140" rx="5" ry="9" />
        <ellipse cx="133" cy="140" rx="5" ry="9" />
      </g>
    </svg>
  );
}
