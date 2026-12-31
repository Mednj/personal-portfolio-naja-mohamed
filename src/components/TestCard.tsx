/** The project's test payment card, with banknote-style rosettes. The number is the public test number used by the app. */
export function TestCard({ label }: { label: string }) {
  return (
    <span className="test-card win">
      <svg viewBox="-50 -50 100 100" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <ellipse key={i} rx="46" ry="17" transform={`rotate(${i * 10})`} />
        ))}
      </svg>
      <b>Agent Pay Guard</b>
      <i />
      <span>4111 •••• •••• 1111</span>
      <small>{label}</small>
    </span>
  );
}
