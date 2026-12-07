export default function Biography({ paragraphs }) {
  return (
    <div className="max-w-prose space-y-4 text-base leading-relaxed text-fg/75 md:text-lg">
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}
