export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="tech-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
