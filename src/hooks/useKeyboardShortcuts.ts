import { useEffect, useCallback } from 'react';

interface ShortcutConfig {
  onNewTask?: () => void;
  onSearch?: () => void;
  onEscape?: () => void;
}

export function useKeyboardShortcuts({ onNewTask, onSearch, onEscape }: ShortcutConfig) {
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    // Don't trigger shortcuts when typing in inputs
    const target = event.target as HTMLElement;
    const isInputFocused = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA';

    // Escape works even when in inputs
    if (event.key === 'Escape' && onEscape) {
      onEscape();
      return;
    }

    if (isInputFocused) return;

    // Ctrl/Cmd + N for new task
    if ((event.metaKey || event.ctrlKey) && event.key === 'n') {
      event.preventDefault();
      onNewTask?.();
      return;
    }

    // / or Ctrl/Cmd + K for search focus
    if (event.key === '/' || ((event.metaKey || event.ctrlKey) && event.key === 'k')) {
      event.preventDefault();
      onSearch?.();
      return;
    }
  }, [onNewTask, onSearch, onEscape]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
