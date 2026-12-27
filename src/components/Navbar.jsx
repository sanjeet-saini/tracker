import React from 'react';
import { Sun, Moon, Flame } from 'lucide-react';
import logo from '../assets/logo.svg';

export default function Navbar({ darkMode, setDarkMode, streak = 5 }) {
  return (
    <header className="glass-card sticky top-4 z-50 px-4 py-3 sm:px-6 mb-6 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="neu-screen grid h-11 w-14 shrink-0 place-items-center rounded-xl">
          <img src={logo} alt="" className="w-11" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-ink">
            Tracker
          </h1>
          <p className="text-xs text-ink-soft">Developer Productivity & Growth Dashboard</p>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="hidden sm:flex items-center space-x-2 neu-inset px-3 py-2 rounded-lg text-xs font-semibold text-ink">
          <Flame className="w-4 h-4" />
          <span>{streak} Day Streak</span>
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="neu-raised neu-button grid size-10 shrink-0 place-items-center rounded-xl text-ink"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
}
