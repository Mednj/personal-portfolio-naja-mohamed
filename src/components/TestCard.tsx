/** The project's test payment card, drawn like a bank card. The number is the public test number used by the app, and the network mark is invented. */
export function TestCard({ label }: { label: string }) {
  return (
    <span className="test-card win">
      <svg viewBox="0 0 317 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 150C70 90 150 190 317 60V200H0Z" fill="#5fa0ff" opacity="0.35" />
        <path d="M0 185C110 120 190 215 317 115V200H0Z" fill="#8fc0ff" opacity="0.3" />
        <path d="M120 0C170 60 250 40 317 0Z" fill="#fff" opacity="0.1" />
      </svg>
      <b>
        Agent Pay Guard
        <svg viewBox="0 0 20 24" aria-hidden="true">
          <path d="M3 8q3 4 0 8M8 5q5 7 0 14M13 2q7 10 0 20" />
        </svg>
      </b>
      <i />
      <span>4111 •••• •••• 1111</span>
      <small>
        {label}
        <svg viewBox="0 0 44 28" aria-hidden="true">
          <circle cx="14" cy="14" r="13" fill="#fff" />
          <circle cx="30" cy="14" r="13" fill="#7fb4ff" opacity="0.85" />
        </svg>
      </small>
    </span>
  );
}
