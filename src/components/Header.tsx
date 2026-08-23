import React from 'react';
import { Calendar, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { getTodayDateString } from '../storage/problemStorage';

interface HeaderProps {
  selectedDate: string;
  onSelectDate: (date: string) => void;
  onOpenHistory: () => void;
  hasEntry: boolean;
  isCompleted: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  selectedDate,
  onSelectDate,
  onOpenHistory,
  hasEntry,
  isCompleted,
}) => {
  const today = getTodayDateString();
  const isToday = selectedDate === today;

  const formatDateLabel = (dateStr: string) => {
    try {
      const [year, month, day] = dateStr.split('-').map(Number);
      const d = new Date(year, month - 1, day);
      return d.toLocaleDateString('pl-PL', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const handlePrevDay = () => {
    const [year, month, day] = selectedDate.split('-').map(Number);
    const prev = new Date(year, month - 1, day - 1);
    const y = prev.getFullYear();
    const m = String(prev.getMonth() + 1).padStart(2, '0');
    const d = String(prev.getDate()).padStart(2, '0');
    onSelectDate(`${y}-${m}-${d}`);
  };

  const handleNextDay = () => {
    const [year, month, day] = selectedDate.split('-').map(Number);
    const next = new Date(year, month - 1, day + 1);
    const y = next.getFullYear();
    const m = String(next.getMonth() + 1).padStart(2, '0');
    const d = String(next.getDate()).padStart(2, '0');
    onSelectDate(`${y}-${m}-${d}`);
  };

  return (
    <header className="w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md sticky top-0 z-10 px-4 py-3 sm:px-6">
      <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
        {/* Left: App Title & Day switch */}
        <div className="flex items-center gap-3">
          <div className="flex items-center space-x-1">
            <button
              id="prev-day-btn"
              type="button"
              onClick={handlePrevDay}
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
              title="Poprzedni dzień"
              aria-label="Poprzedni dzień"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              id="next-day-btn"
              type="button"
              onClick={handleNextDay}
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
              title="Następny dzień"
              aria-label="Następny dzień"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                {isToday ? 'Dzisiaj' : 'Wybrany dzień'}
              </span>
              {!isToday && (
                <button
                  id="go-to-today-btn"
                  type="button"
                  onClick={() => onSelectDate(today)}
                  className="text-xs text-indigo-600 hover:text-indigo-700 underline font-semibold transition-colors"
                >
                  Wróć do dzisiaj
                </button>
              )}
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-800 capitalize">
              {formatDateLabel(selectedDate)}
            </h2>
          </div>
        </div>

        {/* Right: History & Calendar Toggle */}
        <div className="flex items-center gap-2">
          <button
            id="open-history-btn"
            type="button"
            onClick={onOpenHistory}
            className="flex items-center gap-2.5 px-3.5 py-2 sm:px-4 sm:py-2.5 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 rounded-2xl font-semibold text-sm transition-all border border-slate-200 shadow-xs hover:border-slate-300"
            title="Otwórz historię i kalendarz"
            aria-label="Historia i kalendarz"
          >
            <Calendar className="w-4 h-4 text-slate-600" />
            <span className="hidden sm:inline">Historia wpisów</span>
            <span className="sm:hidden">Kalendarz</span>
            {hasEntry && (
              <span
                className={`w-2 h-2 rounded-full ${
                  isCompleted ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
                title={isCompleted ? 'Cel zrealizowany' : 'Cel w toku'}
              />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
