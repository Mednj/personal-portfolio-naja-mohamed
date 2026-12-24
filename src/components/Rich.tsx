/** Renders copy where *word* is highlighted. */
export function Rich({ text, accent = false }: { text: string; accent?: boolean }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={i} className={`not-italic ${accent ? "text-signal" : ""}`}>
            {part.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
