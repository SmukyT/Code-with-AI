import { DailyProblem } from '../types';

const STORAGE_KEY = 'jeden_problem_na_dzis_entries_v1';

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getAllProblems(): Record<string, DailyProblem> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (error) {
    console.error('Błąd podczas odczytu z localStorage:', error);
    return {};
  }
}

export function getProblemByDate(date: string): DailyProblem | null {
  const all = getAllProblems();
  return all[date] || null;
}

export function saveProblem(date: string, text: string, isCompleted = false): DailyProblem {
  const all = getAllProblems();
  const existing = all[date];
  
  const updatedEntry: DailyProblem = {
    date,
    text: text.trim(),
    isCompleted: existing ? existing.isCompleted : isCompleted,
    updatedAt: new Date().toISOString(),
  };

  all[date] = updatedEntry;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch (error) {
    console.error('Błąd podczas zapisu do localStorage:', error);
  }

  return updatedEntry;
}

export function toggleProblemCompletion(date: string): DailyProblem | null {
  const all = getAllProblems();
  const entry = all[date];
  if (!entry) return null;

  entry.isCompleted = !entry.isCompleted;
  entry.updatedAt = new Date().toISOString();
  all[date] = entry;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch (error) {
    console.error('Błąd podczas aktualizacji statusu:', error);
  }

  return entry;
}

export function deleteProblem(date: string): void {
  const all = getAllProblems();
  if (all[date]) {
    delete all[date];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch (error) {
      console.error('Błąd podczas usuwania wpisu:', error);
    }
  }
}
