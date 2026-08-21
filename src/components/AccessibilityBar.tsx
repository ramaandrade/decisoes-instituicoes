import React from 'react';
import { Volume2, VolumeX, Eye, HelpCircle } from 'lucide-react';
import { playClickSound } from '../utils/soundEffects';

interface AccessibilityBarProps {
  audioEnabled: boolean;
  onToggleAudio: () => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
  fontSize: 'normal' | 'large' | 'xlarge';
  onChangeFontSize: (size: 'normal' | 'large' | 'xlarge') => void;
  onOpenGlossary: () => void;
}

export const AccessibilityBar: React.FC<AccessibilityBarProps> = ({
  audioEnabled,
  onToggleAudio,
  highContrast,
  onToggleHighContrast,
  fontSize,
  onChangeFontSize,
  onOpenGlossary,
}) => {
  return (
    <div
      className="bg-slate-900/90 border-b border-slate-800 text-xs py-1.5 px-4 flex flex-wrap items-center justify-between gap-2 text-slate-400"
      role="region"
      aria-label="Controles de Acessibilidade e Ferramentas"
    >
      <div className="flex items-center gap-3">
        <span className="hidden sm:inline font-medium text-slate-300">Acessibilidade:</span>
        
        {/* Font size adjustments */}
        <div className="flex items-center bg-slate-800 rounded px-1.5 py-0.5 border border-slate-700">
          <span className="text-[11px] mr-1 text-slate-400">Texto:</span>
          <button
            type="button"
            onClick={() => {
              playClickSound(audioEnabled);
              onChangeFontSize('normal');
            }}
            className={`px-1.5 py-0.5 rounded text-xs font-semibold ${fontSize === 'normal' ? 'bg-emerald-600 text-white' : 'hover:text-slate-200'}`}
            title="Tamanho de fonte padrão"
            aria-label="Tamanho de fonte normal"
          >
            A
          </button>
          <button
            type="button"
            onClick={() => {
              playClickSound(audioEnabled);
              onChangeFontSize('large');
            }}
            className={`px-1.5 py-0.5 rounded text-sm font-semibold ${fontSize === 'large' ? 'bg-emerald-600 text-white' : 'hover:text-slate-200'}`}
            title="Tamanho de fonte grande"
            aria-label="Tamanho de fonte grande"
          >
            A+
          </button>
          <button
            type="button"
            onClick={() => {
              playClickSound(audioEnabled);
              onChangeFontSize('xlarge');
            }}
            className={`px-1.5 py-0.5 rounded text-base font-bold ${fontSize === 'xlarge' ? 'bg-emerald-600 text-white' : 'hover:text-slate-200'}`}
            title="Tamanho de fonte muito grande"
            aria-label="Tamanho de fonte extra grande"
          >
            A++
          </button>
        </div>

        {/* High contrast toggle */}
        <button
          type="button"
          onClick={() => {
            playClickSound(audioEnabled);
            onToggleHighContrast();
          }}
          className={`flex items-center gap-1 px-2 py-0.5 rounded border transition-colors ${
            highContrast
              ? 'bg-amber-400 text-slate-950 font-bold border-amber-300'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
          }`}
          title="Alternar modo de alto contraste"
          aria-pressed={highContrast}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Alto Contraste</span>
        </button>
      </div>

      <div className="flex items-center gap-3">
        {/* Audio Toggle */}
        <button
          type="button"
          onClick={() => {
            onToggleAudio();
            playClickSound(!audioEnabled);
          }}
          className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
          title={audioEnabled ? 'Desativar efeitos sonoros' : 'Ativar efeitos sonoros'}
          aria-label={audioEnabled ? 'Desativar som' : 'Ativar som'}
        >
          {audioEnabled ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Som: Ligado</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-slate-500" />
              <span>Som: Mudo</span>
            </>
          )}
        </button>

        {/* Quick Glossary Trigger */}
        <button
          type="button"
          onClick={() => {
            playClickSound(audioEnabled);
            onOpenGlossary();
          }}
          className="flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-950/80 hover:bg-indigo-900 text-indigo-300 border border-indigo-700/60 transition-colors"
          title="Abrir glossário de conceitos teóricos"
        >
          <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-medium">Glossário Teórico</span>
        </button>
      </div>
    </div>
  );
};
