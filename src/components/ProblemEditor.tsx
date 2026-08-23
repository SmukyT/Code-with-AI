import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Save, HelpCircle, Trash2, Check, ArrowRight } from 'lucide-react';
import { DailyProblem } from '../types';

interface ProblemEditorProps {
  date: string;
  entry: DailyProblem | null;
  onSave: (date: string, text: string) => void;
  onToggleComplete: (date: string) => void;
  onDelete: (date: string) => void;
  onOpenIdeas: () => void;
}

export const ProblemEditor: React.FC<ProblemEditorProps> = ({
  date,
  entry,
  onSave,
  onToggleComplete,
  onDelete,
  onOpenIdeas,
}) => {
  const [text, setText] = useState(entry?.text || '');
  const [saveFeedback, setSaveFeedback] = useState(false);

  // Sync state when entry or date changes
  useEffect(() => {
    setText(entry?.text || '');
    setSaveFeedback(false);
  }, [entry, date]);

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!text.trim()) return;

    onSave(date, text);
    setSaveFeedback(true);
    setTimeout(() => {
      setSaveFeedback(false);
    }, 2500);
  };

  const hasExistingEntry = !!entry && entry.text.length > 0;
  const isDirty = (entry?.text || '') !== text;

  return (
    <main className="w-full max-w-2xl mx-auto px-4 py-4 sm:py-6 flex flex-col items-center">
      {/* Title Header */}
      <div className="text-center w-full mb-8">
        <span className="text-slate-400 font-semibold uppercase tracking-widest text-xs mb-3 inline-block">
          Jeden dzień • Jeden cel
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800 tracking-tight leading-tight">
          Jaki jest Twój jeden problem na dziś?
        </h1>
        <p className="text-slate-500 mt-3 text-sm sm:text-base max-w-md mx-auto">
          Skup się na jednej najważniejszej trudności. Rozwiązanie jej przesądzi o sukcesie dnia.
        </p>
      </div>

      {/* Main Card Container */}
      <form onSubmit={handleSave} className="w-full space-y-6">
        <div className="w-full bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 p-6 sm:p-8 flex flex-col gap-5">
          <textarea
            id="problem-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Wpisz tutaj swoją główną trudność lub zadanie..."
            rows={4}
            className="w-full text-lg sm:text-2xl font-medium text-slate-700 placeholder-slate-300 border-none focus:ring-0 focus:outline-none resize-none p-0 leading-relaxed"
            aria-label="Twój jeden problem na dziś"
          />

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              id="ideas-help-btn"
              type="button"
              onClick={onOpenIdeas}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
            >
              <HelpCircle className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
              <span>Brakuje mi pomysłu</span>
            </button>

            <span className="text-xs text-slate-400 font-medium">
              {text.trim().length > 0 ? `${text.trim().length} znaków` : '1 priorytet'}
            </span>
          </div>

          {/* Save / Update Button */}
          <button
            id="save-problem-btn"
            type="submit"
            disabled={!text.trim()}
            className={`w-full py-4 sm:py-5 font-bold text-lg sm:text-xl rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2.5 ${
              saveFeedback
                ? 'bg-emerald-600 text-white shadow-emerald-200'
                : !text.trim()
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white shadow-indigo-200 hover:shadow-indigo-300'
            }`}
          >
            {saveFeedback ? (
              <>
                <Check className="w-6 h-6 stroke-[3]" />
                <span>Zapisano pomyślnie!</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>{hasExistingEntry ? 'Zaktualizuj wpis' : 'Zapisz wpis'}</span>
              </>
            )}
          </button>
        </div>

        {/* Completion & Management Bar */}
        {hasExistingEntry && (
          <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white/70 border border-slate-200/80 rounded-2xl p-4 shadow-2xs">
            <button
              id="toggle-complete-btn"
              type="button"
              onClick={() => onToggleComplete(date)}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl text-sm font-bold transition-all ${
                entry?.isCompleted
                  ? 'bg-emerald-50 border border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                  : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {entry?.isCompleted ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                  <span>Cel zrealizowany (sukces)</span>
                </>
              ) : (
                <>
                  <Circle className="w-5 h-5 text-slate-400" />
                  <span>Oznacz jako wykonany</span>
                </>
              )}
            </button>

            <button
              id="delete-entry-btn"
              type="button"
              onClick={() => {
                if (window.confirm('Czy na pewno chcesz usunąć ten wpis?')) {
                  onDelete(date);
                  setText('');
                }
              }}
              className="text-slate-400 hover:text-rose-600 px-3 py-2 text-xs font-semibold hover:bg-rose-50 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Usuń wpis
            </button>
          </div>
        )}

        {/* Category Quick Pills for clean minimalism inspiration */}
        <div className="pt-2 flex flex-col items-center">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
            {['Zdrowie', 'Finanse', 'Nauka', 'Praca', 'Dom', 'Hobby'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={onOpenIdeas}
                className="px-3.5 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-semibold text-slate-600 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50/40 transition-colors shadow-2xs cursor-pointer"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </form>
    </main>
  );
};
