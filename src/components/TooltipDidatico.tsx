import React, { useState, useRef, useEffect } from 'react';
import { Info, BookOpen, Lightbulb, X, HelpCircle } from 'lucide-react';
import { playClickSound } from '../utils/soundEffects';

interface TooltipDidaticoProps {
  title: string;
  biasIdentified: string;
  theoreticalConcept: string;
  authorQuote: string;
  practicalRecommendation: string;
  audioEnabled?: boolean;
  inlineLabel?: string;
  variant?: 'highlight' | 'compact' | 'subtle';
}

export const TooltipDidatico: React.FC<TooltipDidaticoProps> = ({
  title,
  biasIdentified,
  theoreticalConcept,
  authorQuote,
  practicalRecommendation,
  audioEnabled = true,
  inlineLabel = 'Chave Didática & Teoria',
  variant = 'highlight'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);

  // Close on Escape or click outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (tooltipRef.current && !tooltipRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleOpen = () => {
    playClickSound(audioEnabled);
    setIsOpen(!isOpen);
  };

  const showTooltip = isOpen || isHovered;

  return (
    <div className="relative inline-block" ref={tooltipRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={toggleOpen}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium transition-all text-xs sm:text-sm border ${
          variant === 'highlight'
            ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm shadow-amber-950/40 glow-active'
            : 'bg-indigo-950/60 hover:bg-indigo-900/60 text-indigo-300 border-indigo-700/50'
        }`}
        aria-expanded={showTooltip}
        aria-haspopup="dialog"
      >
        <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
        <span>{inlineLabel}</span>
        <HelpCircle className="w-3.5 h-3.5 text-amber-400/70 ml-0.5" />
      </button>

      {/* Floating Tooltip Box */}
      {showTooltip && (
        <div
          role="dialog"
          aria-label={title}
          className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-3 w-[320px] sm:w-[420px] max-w-[90vw] p-4 rounded-xl bg-slate-900/98 backdrop-blur-md border-2 border-amber-500/60 shadow-2xl text-slate-100 animate-in fade-in zoom-in-95 duration-200"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-2 border-b border-slate-700 pb-2 mb-2.5">
            <div className="flex items-center gap-2">
              <Info className="w-5 h-5 text-amber-400 shrink-0" />
              <h4 className="font-bold text-amber-300 text-sm leading-tight">
                {title}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setIsHovered(false);
              }}
              className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition-colors"
              aria-label="Fechar dica"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="space-y-2.5 text-xs text-slate-200">
            {/* Bias Mapping */}
            <div className="bg-amber-950/30 border border-amber-500/20 p-2 rounded-lg">
              <span className="font-semibold text-amber-400 block text-[11px] uppercase tracking-wider mb-0.5">
                Armadilha Comportamental Mapeada:
              </span>
              <p className="text-amber-100 leading-relaxed font-medium">
                {biasIdentified}
              </p>
            </div>

            {/* Theoretical Pillar */}
            <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700">
              <div className="flex items-center gap-1.5 text-indigo-400 text-[11px] font-semibold uppercase tracking-wider mb-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Fundamentação Teórica:</span>
              </div>
              <p className="leading-relaxed text-slate-300">
                {theoreticalConcept}
              </p>
              {authorQuote && (
                <p className="mt-1.5 text-[11px] text-indigo-300/80 italic font-mono">
                  Referência: {authorQuote}
                </p>
              )}
            </div>

            {/* Practical Recommendation */}
            <div className="bg-emerald-950/30 border border-emerald-500/30 p-2.5 rounded-lg">
              <span className="font-semibold text-emerald-400 block text-[11px] uppercase tracking-wider mb-0.5">
                🧭 Recomendação Didática / Boa Prática:
              </span>
              <p className="text-emerald-100 font-medium leading-relaxed">
                {practicalRecommendation}
              </p>
            </div>
          </div>

          {/* Tooltip arrow */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-8 border-transparent border-t-slate-900 pointer-events-none" />
        </div>
      )}
    </div>
  );
};
