import React, { useState } from 'react';
import { CheckSquare, Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';

export default function TaskPlanner({ tasks, setTasks }) {
  const [newTaskText, setNewTaskText] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    const newTask = {
      id: Date.now(),
      text: newTaskText.trim(),
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setNewTaskText('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="glass-card p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <CheckSquare className="w-5 h-5 text-ink" aria-hidden="true" />
            <h3 className="font-semibold text-ink">Task Planner</h3>
          </div>
          <span className="neu-inset rounded-lg px-2.5 py-1 text-xs font-semibold tabular-nums text-ink">
            {progressPercent}% Complete
          </span>
        </div>

        {/* Progress bar */}
        <div className="neu-screen w-full h-3 rounded-md mb-4 overflow-hidden">
          <div
            className="h-full rounded-md bg-[#00e5ff]"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        <form onSubmit={addTask} className="flex space-x-2 mb-4">
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            aria-label="New task"
            placeholder="Add a new development task..."
            className="h-11 flex-1 px-4 neu-inset min-w-0 rounded-xl text-sm text-ink placeholder:text-ink-soft"
          />
          <button
            type="submit"
            className="neu-cyan neu-button grid size-11 shrink-0 place-items-center rounded-xl"
            title="Add Task"
            aria-label="Add task"
          >
            <Plus className="w-5 h-5" />
          </button>
        </form>

        <div className="space-y-3 thin-scroll -mx-5 -mb-2 max-h-64 overflow-y-auto px-5 pt-2 pb-4">
          {tasks.length === 0 ? (
            <p className="text-sm text-ink-soft text-center py-6">No tasks yet. Add one above!</p>
          ) : (
            tasks.map(task => (
              <div
                key={task.id}
                className={`flex items-center justify-between p-3 rounded-xl ${
                  task.completed
                    ? 'neu-inset line-through'
                    : 'neu-raised'
                }`}
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className="flex items-center space-x-3 text-left min-w-0 flex-1 mr-2"
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-ink shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-ink-soft shrink-0" />
                  )}
                  <span className={`min-w-0 text-sm [overflow-wrap:anywhere] ${task.completed ? 'text-ink-soft' : 'text-ink'}`}>
                    {task.text}
                  </span>
                </button>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-ink-soft hover:text-danger transition-colors p-1"
                  title="Delete task"
                  aria-label={`Delete ${task.text}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
