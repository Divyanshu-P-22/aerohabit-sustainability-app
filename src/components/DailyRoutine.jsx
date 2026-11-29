import React, { useState } from 'react';
import { getSeasonLabel } from '../data/constants';
import { Clock, Sunrise, Sun, Moon, CheckCircle2, Circle, Trophy } from 'lucide-react';

const CATEGORY_COLORS = {
  air_quality: { bg: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-800' },
  health: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-800' },
  energy: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800' },
  transport: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-800' },
  diet: { bg: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-800' },
};

export default function DailyRoutine({ routine, season }) {
  const [completedMap, setCompletedMap] = useState({});

  const toggleHabit = (idx) => {
    setCompletedMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const totalHabits = routine.length;
  const completedCount = Object.values(completedMap).filter(Boolean).length;
  const progressPct = totalHabits > 0 ? Math.round((completedCount / totalHabits) * 100) : 0;

  const morningItems = routine
    .map((item, originalIndex) => ({ ...item, originalIndex }))
    .filter((r) => {
      const hour = parseInt(r.time, 10);
      return hour >= 5 && hour < 12;
    });

  const afternoonItems = routine
    .map((item, originalIndex) => ({ ...item, originalIndex }))
    .filter((r) => {
      const hour = parseInt(r.time, 10);
      return hour >= 12 && hour < 18;
    });

  const eveningItems = routine
    .map((item, originalIndex) => ({ ...item, originalIndex }))
    .filter((r) => {
      const hour = parseInt(r.time, 10);
      return hour >= 18 || hour < 5;
    });

  const TimeBlock = ({ title, icon, items, bgGradient }) => (
    <div className="space-y-3">
      <div className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl ${bgGradient}`}>
        {icon}
        <h4 className="font-bold text-sm text-slate-800">{title}</h4>
      </div>
      <div className="space-y-2.5">
        {items.map((item) => {
          const isDone = completedMap[item.originalIndex];
          const colors = CATEGORY_COLORS[item.category] || CATEGORY_COLORS.health;

          return (
            <div
              key={item.originalIndex}
              onClick={() => toggleHabit(item.originalIndex)}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  toggleHabit(item.originalIndex);
                }
              }}
              role="checkbox"
              aria-checked={Boolean(isDone)}
              tabIndex={0}
              className={`flex gap-3.5 items-center p-3.5 rounded-2xl border transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                isDone
                  ? 'bg-emerald-50/60 border-emerald-300 opacity-80'
                  : `${colors.bg} ${colors.border} hover:shadow-sm`
              }`}
            >
              <button
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                className="text-emerald-700 hover:text-emerald-800 focus:outline-none"
              >
                {isDone ? (
                  <CheckCircle2 className="w-5 h-5 fill-emerald-600 text-white" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-400" />
                )}
              </button>

              <div className="flex flex-col items-center min-w-[55px]">
                <span className="text-xl" role="img" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-600 mt-0.5">
                  {item.time}
                </span>
              </div>

              <div className="flex-1">
                <p
                  className={`text-sm font-bold transition-all ${
                    isDone ? 'line-through text-slate-500' : 'text-slate-900'
                  }`}
                >
                  {item.activity}
                </p>
                <p className={`text-xs mt-0.5 font-semibold ${colors.text}`}>↳ {item.impact}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-6 h-6 text-emerald-600" aria-hidden="true" />
            Your Low-Emission Daily Routine
          </h3>
          <p className="text-sm font-medium text-slate-600 mt-1">
            Personalized for {getSeasonLabel(season)} • Click or tap any habit to track daily completion.
          </p>
        </div>

        {/* Interactive Progress Meter */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm min-w-[240px]">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
            <span className="flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-500" aria-hidden="true" />
              Daily Habit Progress
            </span>
            <span className="text-emerald-700">{progressPct}%</span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-label={`Completed ${completedCount} of ${totalHabits} daily sustainability habits`}
            className="h-2.5 bg-slate-100 rounded-full overflow-hidden"
          >
            <div
              className="h-full bg-emerald-600 rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
        <TimeBlock
          title="Morning (6 AM – 12 PM)"
          icon={<Sunrise className="w-5 h-5 text-amber-500" aria-hidden="true" />}
          items={morningItems}
          bgGradient="bg-gradient-to-r from-amber-50 to-orange-50"
        />
        <TimeBlock
          title="Afternoon (12 PM – 6 PM)"
          icon={<Sun className="w-5 h-5 text-yellow-500" aria-hidden="true" />}
          items={afternoonItems}
          bgGradient="bg-gradient-to-r from-yellow-50 to-lime-50"
        />
        <TimeBlock
          title="Evening & Night (6 PM – 6 AM)"
          icon={<Moon className="w-5 h-5 text-indigo-500" aria-hidden="true" />}
          items={eveningItems}
          bgGradient="bg-gradient-to-r from-indigo-50 to-purple-50"
        />
      </div>

      <div className="bg-emerald-50 rounded-3xl border border-emerald-200 p-6">
        <h4 className="text-sm font-bold text-emerald-900 mb-2">💡 Pro Tip: Stack Your Habits</h4>
        <p className="text-sm font-medium text-emerald-800 leading-relaxed">
          Consistency is key: following even 3–4 items from this routine daily can reduce your carbon footprint by{' '}
          <strong>15–25%</strong> and improve your indoor AQI by <strong>20–40 points</strong> within a month.
        </p>
      </div>
    </div>
  );
}
