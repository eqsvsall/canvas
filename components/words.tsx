export function Words({ text, className = '' }: { text: string; className?: string }) {
  const words = text.split(' ');
  return (
    <span data-words className={className}>
      {words.map((w, i) => (
        <span className="wi" key={i}>
          <span className="w">{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}
