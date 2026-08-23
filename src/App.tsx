import { useState, useEffect, useMemo } from 'react';
import {
  getTodayDateString,
  getAllProblems,
  getProblemByDate,
  saveProblem,
  toggleProblemCompletion,
  deleteProblem,
} from './storage/problemStorage';
import { DailyProblem } from './types';
import { Header } from './components/Header';
import { ProblemEditor } from './components/ProblemEditor';
import { IdeaCategoriesModal } from './components/IdeaCategoriesModal';
import { HistoryDrawer } from './components/HistoryDrawer';

export default function App() {
  const [selectedDate, setSelectedDate] = useState<string>(() => getTodayDateString());
  const [entries, setEntries] = useState<Record<string, DailyProblem>>({});
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isIdeasOpen, setIsIdeasOpen] = useState<boolean>(false);

  // Load initial entries from localStorage
  useEffect(() => {
    const loaded = getAllProblems();
    setEntries(loaded);
  }, []);

  const currentEntry = useMemo(() => {
    return entries[selectedDate] || null;
  }, [entries, selectedDate]);

  const handleSave = (date: string, text: string) => {
    const updated = saveProblem(date, text);
    setEntries((prev) => ({
      ...prev,
      [date]: updated,
    }));
  };

  const handleToggleComplete = (date: string) => {
    const updated = toggleProblemCompletion(date);
    if (updated) {
      setEntries((prev) => ({
        ...prev,
        [date]: updated,
      }));
    }
  };

  const handleDelete = (date: string) => {
    deleteProblem(date);
    setEntries((prev) => {
      const copy = { ...prev };
      delete copy[date];
      return copy;
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Top Header */}
      <Header
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        onOpenHistory={() => setIsHistoryOpen(true)}
        hasEntry={!!currentEntry && currentEntry.text.length > 0}
        isCompleted={!!currentEntry?.isCompleted}
      />

      {/* Main Focus Area */}
      <div className="flex-1 flex flex-col justify-center py-6 sm:py-12">
        <ProblemEditor
          date={selectedDate}
          entry={currentEntry}
          onSave={handleSave}
          onToggleComplete={handleToggleComplete}
          onDelete={handleDelete}
          onOpenIdeas={() => setIsIdeasOpen(true)}
        />
      </div>

      {/* Bottom Minimal Status */}
      <footer className="w-full text-center py-4 text-xs text-slate-400 border-t border-slate-200/70">
        <div className="max-w-md mx-auto px-4 flex items-center justify-between">
          <span>Zapis w pamięci Twojej przeglądarki</span>
          <span className="font-semibold">1 dzień = 1 problem</span>
        </div>
      </footer>

      {/* History & Calendar Drawer */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        entries={entries}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        onDeleteEntry={handleDelete}
      />

      {/* Ideas & Categories Modal */}
      <IdeaCategoriesModal
        isOpen={isIdeasOpen}
        onClose={() => setIsIdeasOpen(false)}
      />
    </div>
  );
}

