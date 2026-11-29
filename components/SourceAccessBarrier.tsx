'use client';

import { useEffect, useState } from 'react';

export function SourceAccessBarrier() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function showBarrier(event: Event) {
      event.preventDefault();
      setIsOpen(true);
    }

    function handleKeyDown(event: KeyboardEvent) {
      const key = event.key.toLowerCase();
      const modifierPressed = event.ctrlKey || event.metaKey;
      const sourceShortcut = modifierPressed && key === 'u';
      const devToolsShortcut = event.key === 'F12' || (modifierPressed && event.shiftKey && key === 'i');

      if (sourceShortcut || devToolsShortcut) showBarrier(event);
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('contextmenu', showBarrier);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('contextmenu', showBarrier);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false);
    }

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="source-barrier-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 p-6 text-center text-white backdrop-blur-md"
    >
      <div className="max-w-2xl">
        <p id="source-barrier-title" className="text-4xl font-black tracking-wide sm:text-6xl">
          PROTECTED BY FLACKO
        </p>
        <p className="mt-4 text-base text-slate-300 sm:text-lg">
          Please respect the work behind this website.
        </p>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="mt-8 rounded-full bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Return to website
        </button>
      </div>
    </div>
  );
}
