interface ExamplesProps {
  examples: string[];
}

export function Examples({ examples }: ExamplesProps) {
  return (
    <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
      <p className="text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">💡 Examples</p>
      <ul className="space-y-1.5">
        {examples.map((ex, i) => (
          <li key={i} className="text-amber-200/70 text-sm flex gap-2">
            <span className="text-amber-400">•</span>
            <span>{ex}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
