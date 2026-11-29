import React, { memo } from 'react';
import { Lightbulb, ArrowRight, Car, Utensils, Zap, Wind, Recycle } from 'lucide-react';

const CATEGORY_META = {
  transport: { icon: <Car className="w-4 h-4" aria-hidden="true" />, color: 'bg-rose-500', light: 'bg-rose-50', label: 'Transport' },
  diet: { icon: <Utensils className="w-4 h-4" aria-hidden="true" />, color: 'bg-amber-500', light: 'bg-amber-50', label: 'Diet' },
  energy: { icon: <Zap className="w-4 h-4" aria-hidden="true" />, color: 'bg-blue-500', light: 'bg-blue-50', label: 'Energy' },
  air_quality: { icon: <Wind className="w-4 h-4" aria-hidden="true" />, color: 'bg-sky-500', light: 'bg-sky-50', label: 'Air Quality' },
  lifestyle: { icon: <Recycle className="w-4 h-4" aria-hidden="true" />, color: 'bg-violet-500', light: 'bg-violet-50', label: 'Lifestyle' },
};

const EFFORT_COLORS = {
  Easy: 'bg-emerald-100 text-emerald-800',
  Medium: 'bg-amber-100 text-amber-800',
  High: 'bg-rose-100 text-rose-800',
  'High (one-time setup)': 'bg-rose-100 text-rose-800',
};

export default memo(function Recommendations({ recommendations }) {
  const grouped = {};
  recommendations.forEach((r) => {
    if (!grouped[r.category]) grouped[r.category] = [];
    grouped[r.category].push(r);
  });

  return (
    <div className="space-y-6 animate-fade-in" id="recommendations-container">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-amber-500" aria-hidden="true" />
          Personalized Recommendations
        </h3>
        <p className="text-sm font-medium text-slate-600 mt-1">
          Actionable steps ranked by impact and ease — prioritized for quick financial & green returns.
        </p>
      </div>

      <div className="space-y-6">
        {Object.entries(grouped).map(([category, items]) => {
          const meta = CATEGORY_META[category] || CATEGORY_META.lifestyle;
          return (
            <div key={category}>
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-7 h-7 rounded-xl ${meta.color} flex items-center justify-center text-white`} aria-hidden="true">
                  {meta.icon}
                </div>
                <h4 className="font-bold text-slate-800 text-sm md:text-base">{meta.label}</h4>
              </div>
              <ul role="list" className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {items.map((rec, i) => (
                  <li
                    key={i}
                    role="listitem"
                    className={`${meta.light} rounded-3xl border border-slate-200/80 p-5 hover:shadow-md transition-all animate-slide-up flex flex-col justify-between`}
                    style={{ animationDelay: `${i * 0.08}s` }}
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="text-2xl" role="img" aria-hidden="true">{rec.icon}</span>
                      <div className="flex-1">
                        <h5 className="font-bold text-sm text-slate-900">{rec.title}</h5>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                            <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            {rec.impact}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${EFFORT_COLORS[rec.effort] || EFFORT_COLORS.Medium}`}>
                            {rec.effort}
                          </span>
                        </div>
                        {rec.savings && (
                          <p className="text-xs font-semibold text-slate-700 mt-2.5">
                            💰 {rec.savings}
                          </p>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
});
