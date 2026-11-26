import { SUSTAINABLE_ALTERNATIVES } from '../data/constants';
import { Recycle, ArrowRight, Car, Utensils, Zap, Trash2 } from 'lucide-react';
import { useState } from 'react';

const CATEGORY_META = {
  transport: { icon: <Car className="w-5 h-5 text-white" />, color: 'bg-rose-500', light: 'bg-rose-50', border: 'border-rose-200', title: '🚗 Transport Alternatives' },
  food: { icon: <Utensils className="w-5 h-5 text-white" />, color: 'bg-amber-500', light: 'bg-amber-50', border: 'border-amber-200', title: '🍽️ Food & Diet Alternatives' },
  energy: { icon: <Zap className="w-5 h-5 text-white" />, color: 'bg-blue-500', light: 'bg-blue-50', border: 'border-blue-200', title: '⚡ Energy Alternatives' },
  waste: { icon: <Trash2 className="w-5 h-5 text-white" />, color: 'bg-violet-500', light: 'bg-violet-50', border: 'border-violet-200', title: '♻️ Waste & Lifestyle Alternatives' },
};

const DIFFICULTY_STYLES = {
  Easy: 'bg-emerald-100 text-emerald-700',
  Medium: 'bg-amber-100 text-amber-700',
  Hard: 'bg-rose-100 text-rose-700',
};

export default function SustainableAlternatives() {
  const [activeCategory, setActiveCategory] = useState('transport');

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Recycle className="w-6 h-6 text-emerald-500" />
          Sustainable Alternatives
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Practical swaps for everyday Indian lifestyle choices — with real impact numbers
        </p>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {Object.entries(CATEGORY_META).map(([key, meta]) => (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeCategory === key
                ? `${meta.color} text-white shadow-md`
                : `${meta.light} ${meta.border} border text-slate-600 hover:shadow-sm`
            }`}
          >
            {meta.title}
          </button>
        ))}
      </div>

      {/* Alternatives list */}
      <div className="space-y-3">
        {SUSTAINABLE_ALTERNATIVES[activeCategory]?.map((alt, i) => {
          const meta = CATEGORY_META[activeCategory];
          return (
            <div
              key={i}
              className={`${meta.light} rounded-2xl border ${meta.border} p-5 hover:shadow-md transition-all animate-slide-up`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                {/* Current */}
                <div className="flex-1">
                  <div className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">Instead of</div>
                  <div className="text-sm font-semibold text-slate-700 line-through decoration-rose-300 decoration-2">
                    {alt.current}
                  </div>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex items-center">
                  <ArrowRight className="w-5 h-5 text-emerald-500" />
                </div>

                {/* Alternative */}
                <div className="flex-1">
                  <div className="text-xs font-medium text-emerald-600 uppercase tracking-wider mb-1">Try this</div>
                  <div className="text-sm font-semibold text-emerald-800">
                    ✅ {alt.alternative}
                  </div>
                </div>

                {/* Impact */}
                <div className="flex flex-col items-end gap-1 min-w-[140px]">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                    {alt.savings}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${DIFFICULTY_STYLES[alt.difficulty]}`}>
                    {alt.difficulty}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick wins callout */}
      <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-5">
        <h3 className="font-bold text-emerald-800 mb-2">🎯 Quick Wins: Start These Today</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-emerald-700">
          <div className="flex gap-2 items-start">
            <span>1️⃣</span>
            <span>Carry a reusable bag & water bottle everywhere</span>
          </div>
          <div className="flex gap-2 items-start">
            <span>2️⃣</span>
            <span>Set AC to 24°C minimum and use ceiling fans</span>
          </div>
          <div className="flex gap-2 items-start">
            <span>3️⃣</span>
            <span>Switch off appliances at the plug when not in use</span>
          </div>
        </div>
      </div>
    </div>
  );
}
