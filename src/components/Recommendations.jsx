import { Lightbulb, ArrowRight, Car, Utensils, Zap, Wind, Recycle } from 'lucide-react';

const CATEGORY_META = {
  transport: { icon: <Car className="w-4 h-4" />, color: 'bg-rose-500', light: 'bg-rose-50', label: 'Transport' },
  diet: { icon: <Utensils className="w-4 h-4" />, color: 'bg-amber-500', light: 'bg-amber-50', label: 'Diet' },
  energy: { icon: <Zap className="w-4 h-4" />, color: 'bg-blue-500', light: 'bg-blue-50', label: 'Energy' },
  air_quality: { icon: <Wind className="w-4 h-4" />, color: 'bg-sky-500', light: 'bg-sky-50', label: 'Air Quality' },
  lifestyle: { icon: <Recycle className="w-4 h-4" />, color: 'bg-violet-500', light: 'bg-violet-50', label: 'Lifestyle' },
};

const EFFORT_COLORS = {
  Easy: 'bg-emerald-100 text-emerald-700',
  Medium: 'bg-amber-100 text-amber-700',
  High: 'bg-rose-100 text-rose-700',
  'High (one-time setup)': 'bg-rose-100 text-rose-700',
};

export default function Recommendations({ recommendations }) {
  const grouped = {};
  recommendations.forEach(r => {
    if (!grouped[r.category]) grouped[r.category] = [];
    grouped[r.category].push(r);
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-amber-500" />
          Personalized Recommendations
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Actionable steps ranked by impact and ease — start with the "Easy" ones!
        </p>
      </div>

      <div className="space-y-6">
        {Object.entries(grouped).map(([category, items]) => {
          const meta = CATEGORY_META[category] || CATEGORY_META.lifestyle;
          return (
            <div key={category}>
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-7 h-7 rounded-lg ${meta.color} flex items-center justify-center text-white`}>
                  {meta.icon}
                </div>
                <h3 className="font-semibold text-slate-700">{meta.label}</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {items.map((rec, i) => (
                  <div
                    key={i}
                    className={`${meta.light} rounded-xl border border-slate-100 p-4 hover:shadow-md transition-all animate-slide-up`}
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{rec.icon}</span>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm text-slate-800">{rec.title}</h4>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium">
                            <ArrowRight className="w-3 h-3" />
                            {rec.impact}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${EFFORT_COLORS[rec.effort] || EFFORT_COLORS.Medium}`}>
                            {rec.effort}
                          </span>
                        </div>
                        {rec.savings && (
                          <p className="text-xs text-slate-500 mt-2">💰 {rec.savings}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
