interface DiagramProps {
  text: string;
}

export function Diagram({ text }: DiagramProps) {
  return (
    <div className="bg-gradient-to-r from-purple-900/30 to-indigo-900/30 border border-purple-500/30 rounded-xl p-4">
      <p className="text-purple-400 text-xs font-semibold uppercase tracking-wider mb-3">📐 Diagram</p>
      <div className="flex flex-wrap gap-2 items-center">
        {text.split(/→/).map((phase, i, arr) => (
          <div key={i} className="flex items-center">
            <span className="bg-purple-500/20 text-purple-300 px-3 py-1.5 rounded-lg text-sm font-medium border border-purple-500/30">
              {i + 1}. {phase.trim()}
            </span>
            {i < arr.length - 1 && (
              <span className="text-purple-400 mx-1 text-lg">→</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
