import { useState, useCallback, useEffect } from 'react';

interface FlashcardComponentProps {
  card: { question: string; answer: string };
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
}

export function FlashcardComponent({ card, index, total, onNext, onPrev }: FlashcardComponentProps) {
  const [flipped, setFlipped] = useState(false);
  const [progress, setProgress] = useState(0);

  // Category themes
  const categoryThemes = [
    { gradient: 'from-indigo-500/20 to-blue-600/20', glow: 'rgba(99,102,241,0.2)', accent: '#818cf8', label: 'CIA & AAA', border: 'from-indigo-500 to-blue-500' },
    { gradient: 'from-blue-500/20 to-cyan-600/20', glow: 'rgba(6,182,212,0.2)', accent: '#22d3ee', label: 'Social Eng.', border: 'from-blue-500 to-cyan-500' },
    { gradient: 'from-red-500/20 to-orange-600/20', glow: 'rgba(249,115,22,0.2)', accent: '#fb923c', label: 'Attacks', border: 'from-red-500 to-orange-500' },
    { gradient: 'from-emerald-500/20 to-teal-600/20', glow: 'rgba(20,184,166,0.2)', accent: '#2dd4bf', label: 'Malware', border: 'from-emerald-500 to-teal-500' },
    { gradient: 'from-amber-500/20 to-yellow-600/20', glow: 'rgba(245,158,11,0.2)', accent: '#fbbf24', label: 'Wireless', border: 'from-amber-500 to-yellow-500' },
    { gradient: 'from-violet-500/20 to-purple-600/20', glow: 'rgba(139,92,246,0.2)', accent: '#a78bfa', label: 'Tools', border: 'from-violet-500 to-purple-500' },
    { gradient: 'from-pink-500/20 to-rose-600/20', glow: 'rgba(244,63,94,0.2)', accent: '#fb7185', label: 'Mobile & PC', border: 'from-pink-500 to-rose-500' },
    { gradient: 'from-sky-500/20 to-blue-600/20', glow: 'rgba(14,165,233,0.2)', accent: '#38bdf8', label: 'Laws', border: 'from-sky-500 to-blue-500' },
    { gradient: 'from-fuchsia-500/20 to-purple-600/20', glow: 'rgba(217,70,239,0.2)', accent: '#e879f9', label: 'SOC & Domains', border: 'from-fuchsia-500 to-purple-500' },
    { gradient: 'from-teal-500/20 to-cyan-600/20', glow: 'rgba(45,212,191,0.2)', accent: '#5eead4', label: 'Advanced', border: 'from-teal-500 to-cyan-500' },
  ];

  const cardThemeIndices = [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 5, 5, 6, 7, 7, 7, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9];
  const theme = categoryThemes[cardThemeIndices[index] % categoryThemes.length];

  useEffect(() => {
    setFlipped(false);
    setProgress(index / (total - 1) * 100);
  }, [index, total]);

  const handleFlip = useCallback(() => setFlipped(f => !f), []);

  const handleNav = useCallback((dir: 'left' | 'right') => {
    if (dir === 'left') onPrev();
    else onNext();
  }, [onNext, onPrev]);

  // Keyboard shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); handleFlip(); }
      else if (e.key === 'ArrowLeft') handleNav('left');
      else if (e.key === 'ArrowRight') handleNav('right');
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleFlip, handleNav]);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="w-full flex items-center gap-3">
        <span className="text-xs font-mono text-gray-500 tabular-nums whitespace-nowrap">
          {index + 1} / {total}
        </span>
        <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${theme.border} transition-all duration-700 ease-out`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs text-gray-500 font-medium">{Math.round(progress)}%</span>
      </div>

      {/* Flashcard Container */}
      <div
        className="flashcard-3d w-full cursor-pointer select-none focus:outline-none"
        onClick={handleFlip}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); handleFlip(); }
        }}
        tabIndex={0}
        role="button"
        aria-label={flipped ? 'Show question' : 'Show answer'}
      >
        <div
          className={`flashcard-inner relative w-full min-h-[320px] sm:min-h-[360px] transition-transform duration-700 ease-out ${flipped ? 'flashcard-flipped' : ''}`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* ═══ FRONT — QUESTION ═══ */}
          <div
            className={`flashcard-front absolute inset-0 rounded-3xl overflow-hidden glass-panel noise-overlay ${flipped ? 'opacity-0' : 'opacity-100'}`}
            style={{ backfaceVisibility: 'hidden' }}
          >
            {/* Top gradient bar */}
            <div className={`h-1.5 bg-gradient-to-r ${theme.border} w-full`} />
            
            {/* Card content */}
            <div className="p-8 sm:p-10 flex flex-col items-center justify-center h-full">
              {/* Category badge */}
              <div className={`mb-6 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${theme.border} bg-opacity-15 text-white/80 border border-white/10`}>
                {theme.label}
              </div>

              {/* Question number */}
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${theme.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                <span className="text-2xl font-bold text-white">{index + 1}</span>
              </div>

              {/* Question text */}
              <p className="text-xl sm:text-2xl font-semibold text-white text-center leading-relaxed mb-8">
                {card.question}
              </p>

              {/* Hint */}
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <span className="text-lg">👆</span>
                <span>Click or press <kbd className="px-1.5 py-0.5 glass rounded text-xs font-mono text-gray-400">Space</kbd> to reveal</span>
              </div>
            </div>

            {/* Corner decoration */}
            <div className={`absolute top-6 right-6 w-20 h-20 rounded-full bg-gradient-to-br ${theme.gradient} opacity-20 blur-2xl`} />
          </div>

          {/* ═══ BACK — ANSWER ═══ */}
          <div
            className={`absolute inset-0 rounded-3xl overflow-hidden glass-panel noise-overlay ${flipped ? 'opacity-100' : 'opacity-0'}`}
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            {/* Top gradient bar */}
            <div className={`h-1.5 bg-gradient-to-r ${theme.border} w-full`} />
            
            {/* Card content */}
            <div className="p-8 sm:p-10 flex flex-col items-start h-full">
              {/* Header */}
              <div className="flex items-center justify-between w-full mb-4">
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${theme.gradient} border border-white/10`}>
                  <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${theme.border}`} />
                  <span className="text-white/90">{theme.label}</span>
                </div>
                <span className="text-xs text-gray-500 font-mono">Card #{index + 1}</span>
              </div>

              {/* Answer label */}
              <p className={`text-xs font-semibold uppercase tracking-wider mb-4 bg-gradient-to-r ${theme.border} bg-clip-text text-transparent`}>
                Answer
              </p>

              {/* Answer text */}
              <p className="text-base sm:text-lg text-gray-200 leading-relaxed flex-1 overflow-y-auto">
                {card.answer}
              </p>

              {/* Flip hint */}
              <div className="flex items-center gap-2 text-gray-600 text-xs mt-4 pt-4 border-t border-white/5">
                <span>👆</span>
                <span>Click to see question</span>
              </div>
            </div>

            {/* Corner decoration */}
            <div className={`absolute bottom-6 left-6 w-24 h-24 rounded-full bg-gradient-to-tl ${theme.gradient} opacity-15 blur-2xl`} />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-4 w-full">
        <button
          onClick={(e) => { e.stopPropagation(); handleNav('left'); }}
          className="flex items-center gap-2 px-5 py-3 rounded-xl glass-panel hover:bg-white/10 transition-all text-sm font-medium text-gray-300 hover:text-white"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Prev
        </button>

        {/* Deck progress mini */}
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: Math.min(10, total) }).map((_, i) => {
              const cardIndex = Math.floor(i * total / 10);
              const isActive = cardIndex === index;
              const isPast = cardIndex < index;
              return (
                <div
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? 'w-6 bg-white' : isPast ? 'bg-white/30' : 'bg-white/10'
                  }`}
                />
              );
            })}
          </div>
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); handleNav('right'); }}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${theme.border} text-white text-sm font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105`}
          style={{ boxShadow: `0 8px 30px ${theme.glow}` }}
        >
          Next
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Keyboard hint */}
      <div className="flex items-center gap-4 text-xs text-gray-600">
        <span className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 glass rounded text-[10px] font-mono text-gray-500">←</kbd>
          <kbd className="px-1.5 py-0.5 glass rounded text-[10px] font-mono text-gray-500">→</kbd>
          Navigate
        </span>
        <span className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 glass rounded text-[10px] font-mono text-gray-500">Space</kbd>
          Flip
        </span>
      </div>
    </div>
  );
}
