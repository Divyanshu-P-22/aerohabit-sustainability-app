import { getSeasonLabel } from '../data/constants';
import { Clock, Sunrise, Sun, Moon } from 'lucide-react';

const CATEGORY_COLORS = {
  air_quality: { bg: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-700' },
  health: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700' },
  energy: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700' },
  transport: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-700' },
  diet: { bg: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-700' },
};

export default function DailyRoutine({ routine, season }) {
  const morningItems = routine.filter(r => {
    const hour = parseInt(r.time);
    return hour >= 5 && hour < 12;
  });
  const afternoonItems = routine.filter(r => {
    const hour = parseInt(r.time);
    return hour >= 12 && hour < 18;
  });
  const eveningItems = routine.filter(r => {
    const hour = parseInt(r.time);
    return hour >= 18 || hour < 5;
  });

  const TimeBlock = ({ title, icon, items, bgGradient }) => (
    <div className="space-y-3">
      <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${bgGradient}`}>
        {icon}
        <h4 className="font-semibold text-sm">{title}</h4>
      </div>
      <div className="space-y-2 pl-2">
        {items.map((item, i) => {
          const colors = CATEGORY_COLORS[item.category] || CATEGORY_COLORS.health;
          return (
            <div
              key={i}
              className={`flex gap-3 items-start p-3 rounded-xl border ${colors.bg} ${colors.border} animate-fade-in`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex flex-col items-center min-w-[60px]">
                <span className="text-lg">{item.icon}</span>
                <span className="text-[10px] font-mono text-slate-400 mt-0.5">{item.time}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-700">{item.activity}</p>
                <p className={`text-xs mt-0.5 ${colors.text}`}>↳ {item.impact}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Clock className="w-6 h-6 text-emerald-500" />
          Your Low-Emission Daily Routine
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Personalized for {getSeasonLabel(season)} — follow this routine to minimize your daily carbon footprint & improve indoor air
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-6">
        <TimeBlock
          title="Morning (6 AM – 12 PM)"
          icon={<Sunrise className="w-5 h-5 text-amber-500" />}
          items={morningItems}
          bgGradient="bg-gradient-to-r from-amber-50 to-orange-50"
        />
        <TimeBlock
          title="Afternoon (12 PM – 6 PM)"
          icon={<Sun className="w-5 h-5 text-yellow-500" />}
          items={afternoonItems}
          bgGradient="bg-gradient-to-r from-yellow-50 to-lime-50"
        />
        <TimeBlock
          title="Evening & Night (6 PM – 6 AM)"
          icon={<Moon className="w-5 h-5 text-indigo-500" />}
          items={eveningItems}
          bgGradient="bg-gradient-to-r from-indigo-50 to-purple-50"
        />
      </div>

      <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-5">
        <h4 className="text-sm font-bold text-emerald-800 mb-2">💡 Pro Tip: Stack Your Habits</h4>
        <p className="text-sm text-emerald-700">
          The most impactful change is consistency. Even following 3-4 items from this routine daily
          can reduce your carbon footprint by <strong>15-25%</strong> and improve your indoor AQI by{' '}
          <strong>20-40 points</strong> within a month.
        </p>
      </div>
    </div>
  );
}
