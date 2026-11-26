import { getAQICategory, getSustainabilityGrade } from '../utils/calculations';
import { getSeasonLabel, TRANSPORT_EMISSIONS, DIET_EMISSIONS } from '../data/constants';
import { TrendingDown, TrendingUp, Minus, Gauge, Leaf, Wind, Flame, Utensils, Car } from 'lucide-react';

function MetricCard({ icon, title, value, unit, color, subtext, delay }) {
  return (
    <div className={`bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-all animate-slide-up ${delay}`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          {icon}
        </div>
      </div>
      <div className="text-2xl font-bold text-slate-800 animate-count-up">{value}</div>
      <div className="text-xs text-slate-500">{unit}</div>
      <div className="text-sm font-medium text-slate-700 mt-1">{title}</div>
      {subtext && <div className="text-xs text-slate-400 mt-1">{subtext}</div>}
    </div>
  );
}

function BreakdownBar({ label, value, total, color, icon }) {
  const pct = total > 0 ? (value / total) * 100 : 0;
  return (
    <div className="flex items-center gap-3">
      <span className="text-lg w-6 text-center">{icon}</span>
      <div className="flex-1">
        <div className="flex justify-between text-xs mb-1">
          <span className="font-medium text-slate-600">{label}</span>
          <span className="text-slate-500">{value.toFixed(1)} kg ({pct.toFixed(0)}%)</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${pct}%`, backgroundColor: color }}
          />
        </div>
      </div>
    </div>
  );
}

function AQIGauge({ value, label, size = 'lg' }) {
  const category = getAQICategory(value);
  const angle = Math.min((value / 500) * 180, 180);
  const isLg = size === 'lg';

  return (
    <div className="flex flex-col items-center">
      <div className={`relative ${isLg ? 'w-40 h-20' : 'w-28 h-14'}`}>
        <svg className="w-full h-full" viewBox="0 0 160 80">
          {/* Background arc */}
          <path
            d="M 10 75 A 65 65 0 0 1 150 75"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Value arc */}
          <path
            d="M 10 75 A 65 65 0 0 1 150 75"
            fill="none"
            stroke={category.color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${(angle / 180) * 204} 204`}
            className="transition-all duration-1000 ease-out"
          />
          {/* Needle */}
          <line
            x1="80"
            y1="75"
            x2={80 + 50 * Math.cos(Math.PI - (angle * Math.PI) / 180)}
            y2={75 - 50 * Math.sin(Math.PI - (angle * Math.PI) / 180)}
            stroke={category.color}
            strokeWidth="2.5"
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
          <circle cx="80" cy="75" r="4" fill={category.color} />
        </svg>
      </div>
      <div className="text-center -mt-1">
        <div className={`font-bold ${isLg ? 'text-3xl' : 'text-xl'}`} style={{ color: category.color }}>
          {value}
        </div>
        <div className={`font-semibold ${isLg ? 'text-sm' : 'text-xs'}`} style={{ color: category.color }}>
          {category.label}
        </div>
        <div className="text-xs text-slate-400">{label}</div>
      </div>
    </div>
  );
}

export default function Dashboard({ profile, footprint, indoorAQI, outdoorAQI, sustainabilityScore, season }) {
  const grade = getSustainabilityGrade(sustainabilityScore);
  const vsAvg = footprint.vsAverage;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Your Sustainability Dashboard
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            📍 {profile.city?.name}, {profile.city?.zone} • {getSeasonLabel(season)}
          </p>
        </div>
        {/* Sustainability Score Badge */}
        <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border-2 shadow-lg animate-pulse-glow" style={{ borderColor: grade.color, backgroundColor: `${grade.color}10` }}>
          <div className="text-4xl font-black" style={{ color: grade.color }}>{grade.grade}</div>
          <div>
            <div className="text-sm font-bold" style={{ color: grade.color }}>{grade.label}</div>
            <div className="text-xs text-slate-500">Score: {sustainabilityScore}/100</div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          icon={<Flame className="w-5 h-5 text-white" />}
          title="Daily Carbon Footprint"
          value={footprint.total.toFixed(1)}
          unit="kg CO₂/day"
          color="bg-rose-500"
          subtext={`${footprint.yearly} kg CO₂/year`}
          delay="stagger-1"
        />
        <MetricCard
          icon={
            vsAvg <= 0 ? <TrendingDown className="w-5 h-5 text-white" /> :
            vsAvg > 0 ? <TrendingUp className="w-5 h-5 text-white" /> :
            <Minus className="w-5 h-5 text-white" />
          }
          title="vs Indian Average"
          value={`${vsAvg > 0 ? '+' : ''}${vsAvg}%`}
          unit="compared to 5.2 kg/day avg"
          color={vsAvg <= 0 ? 'bg-emerald-500' : 'bg-amber-500'}
          subtext={vsAvg <= 0 ? 'Below average — great!' : 'Above average — room to improve'}
          delay="stagger-2"
        />
        <MetricCard
          icon={<Wind className="w-5 h-5 text-white" />}
          title="Indoor Air Quality"
          value={indoorAQI}
          unit="AQI (estimated)"
          color={indoorAQI <= 100 ? 'bg-emerald-500' : indoorAQI <= 200 ? 'bg-amber-500' : 'bg-rose-500'}
          subtext={getAQICategory(indoorAQI).label}
          delay="stagger-3"
        />
        <MetricCard
          icon={<Gauge className="w-5 h-5 text-white" />}
          title="Outdoor AQI"
          value={outdoorAQI}
          unit={`${profile.city?.name || 'City'} current est.`}
          color={outdoorAQI <= 100 ? 'bg-sky-500' : outdoorAQI <= 200 ? 'bg-amber-500' : 'bg-rose-500'}
          subtext={getAQICategory(outdoorAQI).label}
          delay="stagger-4"
        />
      </div>

      {/* AQI Gauges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm text-center">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">🌬️ Outdoor Air Quality</h3>
          <AQIGauge value={outdoorAQI} label={`${profile.city?.name || 'Your City'}`} />
          <p className="text-xs text-slate-400 mt-3">{getAQICategory(outdoorAQI).advice}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm text-center">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">🏠 Indoor Air Quality</h3>
          <AQIGauge value={indoorAQI} label="Your Home" />
          <p className="text-xs text-slate-400 mt-3">{getAQICategory(indoorAQI).advice}</p>
        </div>
      </div>

      {/* Emissions Breakdown */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-5">🔥 Emissions Breakdown</h3>
        <div className="space-y-4">
          <BreakdownBar label="Transport" value={footprint.transport} total={footprint.total} color="#f43f5e" icon="🚗" />
          <BreakdownBar label="Diet & Food" value={footprint.diet} total={footprint.total} color="#f59e0b" icon="🍽️" />
          <BreakdownBar label="Home Energy" value={footprint.energy} total={footprint.total} color="#3b82f6" icon="⚡" />
          <BreakdownBar label="Cooking Fuel" value={footprint.cooking} total={footprint.total} color="#8b5cf6" icon="🔥" />
        </div>
        <div className="mt-5 pt-4 border-t border-slate-100 flex justify-between text-sm">
          <span className="font-semibold text-slate-700">Total Daily Emissions</span>
          <span className="font-bold text-rose-600">{footprint.total.toFixed(1)} kg CO₂</span>
        </div>
      </div>
    </div>
  );
}
