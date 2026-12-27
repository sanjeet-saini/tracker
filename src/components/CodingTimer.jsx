import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Timer } from 'lucide-react';
import Dial from './Dial';

const DAILY_TARGET_SECONDS = 2 * 3600;

export default function CodingTimer({ totalSeconds, setTotalSeconds }) {
  const [isActive, setIsActive] = useState(false);

  // Saving to localStorage happens in App whenever totalSeconds changes
  useEffect(() => {
    if (!isActive) return undefined;
    const interval = setInterval(() => {
      setTotalSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isActive, setTotalSeconds]);

  const formatTime = (secs) => {
    const hours = Math.floor(secs / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const seconds = secs % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const handleReset = () => {
    setIsActive(false);
    setTotalSeconds(0);
  };

  const hoursLogged = (totalSeconds / 3600).toFixed(1);

  return (
    <div className="glass-card p-6 flex flex-col justify-between">

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Timer className="w-5 h-5 text-ink" aria-hidden="true" />
          <h3 className="font-semibold text-ink">Coding Time Tracker</h3>
        </div>
        <span className="neu-inset rounded-lg px-2.5 py-1 text-xs font-semibold tabular-nums text-ink">
          Today: {hoursLogged} hrs
        </span>
      </div>

      <div className="my-4 flex flex-col items-center text-center">
        <Dial
          value={(totalSeconds / DAILY_TARGET_SECONDS) * 100}
          label={`${formatTime(totalSeconds)} of the 2 hour daily target`}
        >
          <span className="font-mono text-xl font-bold tabular-nums text-ink">
            {formatTime(totalSeconds)}
          </span>
        </Dial>
        <p className="text-xs text-ink-soft mt-4">
          {isActive ? '🟢 Active coding session in progress...' : '⏸️ Timer paused'}
        </p>
      </div>

      <div className="flex items-center justify-center space-x-3">
        <button
          onClick={() => setIsActive(!isActive)}
          className="neu-cyan neu-button flex h-11 items-center space-x-2 rounded-xl px-5 font-semibold"
        >
          {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          <span>{isActive ? 'Pause' : 'Start Coding'}</span>
        </button>

        <button
          onClick={handleReset}
          className="neu-raised neu-button grid size-11 place-items-center rounded-xl text-ink"
          title="Reset Timer"
          aria-label="Reset timer"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
