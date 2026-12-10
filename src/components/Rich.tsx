/** Renders copy where *word* is set in the italic serif accent. */
export function Rich({ text, accent = false }: { text: string; accent?: boolean }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={i} className={`font-serif font-normal italic tracking-normal ${accent ? "text-signal" : ""}`}>
            {part.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
