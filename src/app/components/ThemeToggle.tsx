'use client';

import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('fitwise-theme');
    if (saved === 'dark') {
      setIsDark(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    localStorage.setItem('fitwise-theme', next ? 'dark' : 'light');
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="relative w-14 h-7 rounded-full border border-white/20 bg-white/30 dark-toggle-track flex items-center transition-all duration-500 shadow-inner hover:border-rosegold/40 group"
    >
      {/* Sliding knob */}
      <div
        className={`absolute top-0.5 w-6 h-6 rounded-full shadow-md flex items-center justify-center transition-all duration-500 ${
          isDark
            ? 'translate-x-[1.65rem] bg-luxury-dark border border-gold/30'
            : 'translate-x-0.5 bg-white border border-rosegold/20'
        }`}
      >
        {isDark ? (
          <Moon className="w-3 h-3 text-gold" />
        ) : (
          <Sun className="w-3 h-3 text-rosegold" />
        )}
      </div>
    </button>
  );
}
