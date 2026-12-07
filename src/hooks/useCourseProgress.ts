import { useState, useCallback } from 'react';

const STORAGE_KEY = 'hezii_completed_lessons_v1';

function readStoredLessons(): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((n) => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

export function useCourseProgress() {
  const [completedLessons, setCompletedLessons] = useState<number[]>(() =>
    readStoredLessons(),
  );

  const toggleLesson = useCallback((lessonNumber: number) => {
    setCompletedLessons((prev) => {
      const next = prev.includes(lessonNumber)
        ? prev.filter((n) => n !== lessonNumber)
        : [...prev, lessonNumber].sort((a, b) => a - b);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors in restricted environments
      }
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    setCompletedLessons([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return {
    completedLessons,
    toggleLesson,
    resetProgress,
  };
}
