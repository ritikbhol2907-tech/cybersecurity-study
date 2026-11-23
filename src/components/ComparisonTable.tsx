import { useState } from 'react';

interface ComparisonTableProps {
  title: string;
  rows: { label: string; values: string[] }[];
}

export function ComparisonTable({ title, rows }: ComparisonTableProps) {
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-700">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-800">
            <th className="p-3 text-left text-gray-400 font-medium sticky left-0 bg-gray-800 z-10 min-w-[120px]">{title}</th>
            {rows[0]?.values.map((_, i) => (
              <th
                key={i}
                className="p-3 text-left font-semibold text-white min-w-[140px] transition-colors duration-200"
                onMouseEnter={() => setHoveredCol(i)}
                onMouseLeave={() => setHoveredCol(null)}
              >
                {rows[0]?.values[i]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(1).map((row, ri) => (
            <tr key={ri} className="border-t border-gray-700 hover:bg-gray-800/50 transition-colors">
              <td className="p-3 font-medium text-gray-300 bg-gray-900/50 sticky left-0 z-10 border-r border-gray-700">
                {row.label}
              </td>
              {row.values.map((val, ci) => (
                <td
                  key={ci}
                  className={`p-3 text-gray-400 transition-colors duration-200 ${
                    hoveredCol === ci ? 'bg-blue-500/10' : ''
                  }`}
                >
                  {val}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
