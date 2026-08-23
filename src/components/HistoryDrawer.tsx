import React, { useState } from 'react';
import {
  X,
  Calendar as CalendarIcon,
  List,
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Trash2,
} from 'lucide-react';
import { DailyProblem } from '../types';
import { getTodayDateString } from '../storage/problemStorage';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: Record<string, DailyProblem>;
  selectedDate: string;
  onSelectDate: (date: string) => void;
  onDeleteEntry: (date: string) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  entries,
  selectedDate,
  onSelectDate,
  onDeleteEntry,
}) => {
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const today = getTodayDateString();

  // Current calendar month view state
  const [viewYear, setViewYear] = useState(() => {
    const [y] = selectedDate.split('-').map(Number);
    return y || new Date().getFullYear();
  });
  const [viewMonth, setViewMonth] = useState(() => {
    const [, m] = selectedDate.split('-').map(Number);
    return (m !== undefined ? m - 1 : new Date().getMonth());
  });

  if (!isOpen) return null;

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((prev) => prev - 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((prev) => prev + 1);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  // Build calendar matrix
  const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  // In Poland, week starts on Monday (0 is Sunday in JS, so adjust)
  const startDay = (firstDayOfMonth.getDay() + 6) % 7; // Monday = 0, Sunday = 6

  const monthLabel = firstDayOfMonth.toLocaleDateString('pl-PL', {
    month: 'long',
    year: 'numeric',
  });

  // Calculate statistics
  const entriesList: DailyProblem[] = (Object.values(entries) as DailyProblem[]).sort((a, b) =>
    b.date.localeCompare(a.date)
  );
  const totalEntries = entriesList.length;
  const completedCount = entriesList.filter((e) => e.isCompleted).length;
  const pendingCount = totalEntries - completedCount;

  return (
    <div
      id="history-drawer-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/30 backdrop-blur-xs flex justify-end"
      onClick={onClose}
    >
      <div
        id="history-drawer-panel"
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div>
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-indigo-600" />
              Historia wpisów
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Przeglądaj swoje wpisy i status ich realizacji
            </p>
          </div>
          <button
            id="close-history-btn"
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-xl transition-colors"
            aria-label="Zamknij historię"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Legend / Stats Summary */}
        <div className="p-3 sm:px-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-bold text-emerald-600">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Wykonane: {completedCount}
            </span>
            <span className="flex items-center gap-1.5 font-bold text-rose-500">
              <AlertCircle className="w-3.5 h-3.5" />
              Niewykonane: {pendingCount}
            </span>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-200/60 rounded-xl p-0.5">
            <button
              id="view-calendar-tab"
              type="button"
              onClick={() => setViewMode('calendar')}
              className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'calendar'
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Widok kalendarza"
            >
              <CalendarIcon className="w-4 h-4" />
            </button>
            <button
              id="view-list-tab"
              type="button"
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'list'
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Widok listy"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {viewMode === 'calendar' ? (
            <div className="space-y-4">
              {/* Month Navigation */}
              <div className="flex items-center justify-between px-1 mb-2">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  className="w-7 h-7 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg flex items-center justify-center text-xs transition-colors"
                  aria-label="Poprzedni miesiąc"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-bold text-slate-800 capitalize text-sm sm:text-base">
                  {monthLabel}
                </span>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  className="w-7 h-7 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg flex items-center justify-center text-xs transition-colors"
                  aria-label="Następny miesiąc"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Day names */}
              <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-bold text-slate-400 mb-2 uppercase">
                <div>PN</div>
                <div>WT</div>
                <div>ŚR</div>
                <div>CZ</div>
                <div>PT</div>
                <div>SO</div>
                <div>ND</div>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">
                {/* Empty slots for offset */}
                {Array.from({ length: startDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-8 flex items-center justify-center text-[11px] text-slate-300"></div>
                ))}

                {/* Days in Month */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(
                    dayNum
                  ).padStart(2, '0')}`;
                  const entry = entries[dateStr];
                  const isSelected = dateStr === selectedDate;
                  const isDayToday = dateStr === today;

                  return (
                    <button
                      key={dateStr}
                      type="button"
                      onClick={() => {
                        onSelectDate(dateStr);
                        onClose();
                      }}
                      className={`relative h-9 rounded-xl flex items-center justify-center text-[11px] font-bold transition-all ${
                        isDayToday && !entry
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                          : entry?.isCompleted
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                          : entry
                          ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                          : isSelected
                          ? 'bg-slate-200 text-slate-800'
                          : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <span>{dayNum}</span>

                      {/* Status indicator dot badge on corner */}
                      {entry && (
                        <div
                          className={`absolute -top-1 -right-1 w-2 h-2 rounded-full border border-white ${
                            entry.isCompleted ? 'bg-emerald-500' : 'bg-rose-500'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Calendar Legend Details */}
              <div className="mt-8 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span>Zielony – cel zrealizowany (sukces)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <span>Czerwony – cel wpisany, niewykonany</span>
                </div>
              </div>
            </div>
          ) : (
            /* List View */
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                Ostatnie problemy
              </h4>
              {entriesList.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <Clock className="w-10 h-10 mx-auto mb-2 opacity-40 text-slate-400" />
                  <p className="font-semibold text-sm text-slate-600">Brak zapisanych wpisów</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Wpisz swój problem na dziś w głównym formularzu.
                  </p>
                </div>
              ) : (
                entriesList.map((item) => {
                  const [y, m, d] = item.date.split('-').map(Number);
                  const dateObj = new Date(y, m - 1, d);
                  const dateFormatted = dateObj.toLocaleDateString('pl-PL', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  });

                  const isCurrentSelected = item.date === selectedDate;

                  return (
                    <div
                      key={item.date}
                      onClick={() => {
                        onSelectDate(item.date);
                        onClose();
                      }}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        isCurrentSelected
                          ? 'border-indigo-600 bg-indigo-50/30 ring-1 ring-indigo-600'
                          : 'border-slate-100 hover:border-slate-200 bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider ${
                            item.isCompleted ? 'text-emerald-600' : 'text-rose-600'
                          }`}
                        >
                          {item.isCompleted ? 'Wykonany' : 'Niewykonany'} • {dateFormatted}
                        </span>
                      </div>

                      <p className="text-sm font-medium text-slate-700 line-clamp-2 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* Footer Action */}
        <div className="p-4 bg-slate-50 border-t border-slate-100">
          <button
            type="button"
            onClick={() => {
              onSelectDate(today);
              onClose();
            }}
            className="w-full py-3.5 bg-slate-800 hover:bg-slate-900 text-white rounded-2xl font-bold text-sm transition-colors shadow-xs"
          >
            Przejdź do dzisiejszego dnia
          </button>
        </div>
      </div>
    </div>
  );
};
