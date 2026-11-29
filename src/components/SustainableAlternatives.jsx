import React, { useState, memo } from 'react';
import { SUSTAINABLE_ALTERNATIVES } from '../data/constants';
import { Recycle, ArrowRight, Car, Utensils, Zap, Trash2 } from 'lucide-react';

const CATEGORY_META = {
  transport: { icon: <Car className="w-5 h-5 text-white" aria-hidden="true" />, color: 'bg-rose-500', light: 'bg-rose-50', border: 'border-rose-200', title: '🚗 Transport Alternatives' },
  food: { icon: <Utensils className="w-5 h-5 text-white" aria-hidden="true" />, color: 'bg-amber-500', light: 'bg-amber-50', border: 'border-amber-200', title: '🍽️ Food & Diet Alternatives' },
  energy: { icon: <Zap className="w-5 h-5 text-white" aria-hidden="true" />, color: 'bg-blue-500', light: 'bg-blue-50', border: 'border-blue-200', title: '⚡ Energy Alternatives' },
  waste: { icon: <Trash2 className="w-5 h-5 text-white" aria-hidden="true" />, color: 'bg-violet-500', light: 'bg-violet-50', border: 'border-violet-200', title: '♻️ Waste & Lifestyle Alternatives' },
};

const DIFFICULTY_STYLES = {
  Easy: 'bg-emerald-100 text-emerald-800',
  Medium: 'bg-amber-100 text-amber-800',
  Hard: 'bg-rose-100 text-rose-800',
};

export default memo(function SustainableAlternatives() {
  const [activeCategory, setActiveCategory] = useState('transport');

  return (
    <div className="space-y-6 animate-fade-in" id="sustainable-alternatives-container">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Recycle className="w-6 h-6 text-emerald-600" aria-hidden="true" />
          Sustainable Alternatives & Swaps
        </h3>
        <p className="text-sm font-medium text-slate-600 mt-1">
          Practical swaps for everyday Indian lifestyle choices with quantified impact metrics.
        </p>
      </div>

      {/* Accessible Category tabs */}
      <div
        role="tablist"
        aria-label="Sustainable swap categories"
        className="flex gap-2 overflow-x-auto pb-1"
      >
        {Object.entries(CATEGORY_META).map(([key, meta]) => {
          const isSelected = activeCategory === key;
          return (
            <button
              key={key}
              role="tab"
              id={`tab-alt-${key}`}
              aria-controls={`panel-alt-${key}`}
              aria-selected={isSelected}
              onClick={() => setActiveCategory(key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs md:text-sm font-bold whitespace-nowrap transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                isSelected
                  ? `${meta.color} text-white shadow-md`
                  : `${meta.light} ${meta.border} border text-slate-700 hover:shadow-sm`
              }`}
            >
              {meta.title}
            </button>
          );
        })}
      </div>

      {/* Alternatives list */}
      <div
        id={`panel-alt-${activeCategory}`}
        role="tabpanel"
        aria-labelledby={`tab-alt-${activeCategory}`}
        className="space-y-3"
      >
        {SUSTAINABLE_ALTERNATIVES[activeCategory]?.map((alt, i) => {
          const meta = CATEGORY_META[activeCategory];
          return (
            <div
              key={i}
              role="region"
              aria-label={`Alternative for ${alt.current}: ${alt.alternative}`}
              className={`${meta.light} rounded-3xl border ${meta.border} p-5 hover:shadow-md transition-all animate-slide-up`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                {/* Current */}
                <div className="flex-1">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Instead of
                  </span>
                  <del className="text-sm font-semibold text-slate-700 no-underline block">
                    <span className="line-through decoration-rose-400 decoration-2">{alt.current}</span>
                  </del>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex items-center" aria-hidden="true">
                  <ArrowRight className="w-5 h-5 text-emerald-600" />
                </div>

                {/* Alternative */}
                <div className="flex-1">
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block mb-1">
                    Try this
                  </span>
                  <span className="text-sm font-bold text-emerald-950 block">
                    ✅ {alt.alternative}
                  </span>
                </div>

                {/* Impact */}
                <div className="flex flex-col items-end gap-1 min-w-[140px]">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black">
                    {alt.savings}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${DIFFICULTY_STYLES[alt.difficulty]}`}>
                    {alt.difficulty}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick wins callout */}
      <div className="bg-emerald-50 rounded-3xl border border-emerald-200 p-6">
        <h4 className="font-bold text-emerald-900 mb-2">🎯 Quick Wins: Start These Today</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-sm font-medium text-emerald-800">
          <div className="flex gap-2 items-start">
            <span aria-hidden="true">1️⃣</span>
            <span>Carry a reusable cotton/jute bag & water bottle everywhere.</span>
          </div>
          <div className="flex gap-2 items-start">
            <span aria-hidden="true">2️⃣</span>
            <span>Set AC to 24°C–26°C minimum and run with a ceiling fan.</span>
          </div>
          <div className="flex gap-2 items-start">
            <span aria-hidden="true">3️⃣</span>
            <span>Switch off electronics at the plug to kill phantom loads.</span>
          </div>
        </div>
      </div>
    </div>
  );
});
