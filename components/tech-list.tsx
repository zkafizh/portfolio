export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="tech-list font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
