import React from 'react';
import { PieChart } from 'lucide-react';
import Dial from './Dial';

export default function TaskDoughnutChart({ tasks }) {
  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.length - completedCount;
  const percent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="glass-card p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <PieChart className="w-5 h-5 text-ink" aria-hidden="true" />
          <h3 className="font-semibold text-ink">Task Completion Ratio</h3>
        </div>
        <span className="text-xs text-ink-soft">Total: {tasks.length}</span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center py-2">
        <Dial value={percent} label={`${percent}% of tasks completed`}>
          <span className="text-3xl font-bold tabular-nums text-ink">{percent}%</span>
          <span className="text-xs text-ink-soft">Done</span>
        </Dial>
        <p className="mt-4 text-xs text-ink-soft">
          Completed: {completedCount} &bull; Pending: {pendingCount}
        </p>
      </div>
    </div>
  );
}
