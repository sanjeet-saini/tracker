import React, { useState } from 'react';
import { Award, Zap, Plus } from 'lucide-react';

export default function SkillTracker({ skills, setSkills }) {
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(50);

  const updateSkillLevel = (id, newLevel) => {
    setSkills(skills.map(s => s.id === id ? { ...s, level: Number(newLevel) } : s));
  };

  const addSkill = (e) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    const newSkill = {
      id: Date.now(),
      name: newSkillName.trim(),
      level: Number(newSkillLevel),
    };
    setSkills([...skills, newSkill]);
    setNewSkillName('');
    setNewSkillLevel(50);
  };

  const avgSkill = skills.length > 0
    ? Math.round(skills.reduce((acc, curr) => acc + curr.level, 0) / skills.length)
    : 0;

  return (
    <div className="glass-card p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-ink" aria-hidden="true" />
            <h3 className="font-semibold text-ink">Skill Progress Tracker</h3>
          </div>
          <span className="neu-inset rounded-lg px-2.5 py-1 text-xs font-semibold tabular-nums text-ink flex items-center space-x-1">
            <Zap className="w-3 h-3 mr-1" />
            Avg: {avgSkill}%
          </span>
        </div>

        <form onSubmit={addSkill} className="flex space-x-2 mb-4">
          <input
            type="text"
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            aria-label="New skill"
            placeholder="New skill (e.g. Go, Rust)..."
            className="h-11 flex-1 px-4 neu-inset min-w-0 rounded-xl text-sm text-ink placeholder:text-ink-soft"
          />
          <input
            type="number"
            min="0"
            max="100"
            value={newSkillLevel}
            onChange={(e) => setNewSkillLevel(e.target.value)}
            className="h-11 w-16 shrink-0 px-2 text-center neu-inset rounded-xl text-sm text-ink placeholder:text-ink-soft"
            title="Proficiency %"
            aria-label="Proficiency %"
          />
          <button
            type="submit"
            className="neu-cyan neu-button grid size-11 shrink-0 place-items-center rounded-xl"
            title="Add Skill"
            aria-label="Add skill"
          >
            <Plus className="w-5 h-5" />
          </button>
        </form>

        <div className="space-y-3 thin-scroll -mx-5 -mb-2 max-h-64 overflow-y-auto px-5 pt-2 pb-4">
          {skills.map(skill => (
            <div key={skill.id} className="space-y-1">
              <div className="flex justify-between text-xs font-medium text-ink">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="flex items-center space-x-3">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={skill.level}
                  onChange={(e) => updateSkillLevel(skill.id, e.target.value)}
                  aria-label={`${skill.name} level`}
                  className="neu-range"
                  style={{ '--value': `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
