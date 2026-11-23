interface KeyPointsProps {
  points: string[];
}

export function KeyPoints({ points }: KeyPointsProps) {
  return (
    <div className="space-y-2.5">
      {points.map((point, i) => (
        <div key={i} className="flex gap-3 items-start group">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold mt-0.5 group-hover:bg-indigo-500/40 transition-all group-hover:scale-110">
            {i + 1}
          </span>
          <span className="text-gray-300 leading-relaxed group-hover:text-white transition-colors">{point}</span>
        </div>
      ))}
    </div>
  );
}
