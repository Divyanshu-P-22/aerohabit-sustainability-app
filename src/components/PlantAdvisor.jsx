import { AIR_PURIFYING_PLANTS } from '../data/constants';
import { Leaf, Droplets, Sun, ShoppingBag } from 'lucide-react';
import { getAQICategory } from '../utils/calculations';

export default function PlantAdvisor({ indoorAQI }) {
  const aqiCat = getAQICategory(indoorAQI);
  const recommendedCount = indoorAQI > 150 ? 8 : indoorAQI > 100 ? 6 : 4;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Leaf className="w-6 h-6 text-emerald-500" />
          Indoor Plant Advisor
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          NASA-proven air-purifying plants perfect for Indian homes • Based on your Indoor AQI: {' '}
          <span className="font-semibold" style={{ color: aqiCat.color }}>{indoorAQI} ({aqiCat.label})</span>
        </p>
      </div>

      {/* Recommendation banner */}
      <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-5 flex flex-col md:flex-row items-center gap-4">
        <div className="text-5xl animate-float">🌱</div>
        <div>
          <h3 className="font-bold text-emerald-800">
            We recommend at least {recommendedCount} air-purifying plants for your home
          </h3>
          <p className="text-sm text-emerald-700 mt-1">
            Based on your indoor AQI of {indoorAQI}, adding {recommendedCount}+ plants from the list below
            can reduce indoor pollutants by <strong>12-20 AQI points</strong> and improve oxygen levels.
          </p>
        </div>
      </div>

      {/* Plant cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {AIR_PURIFYING_PLANTS.map((plant, i) => (
          <div
            key={plant.name}
            className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all animate-slide-up"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                <Leaf className="w-4 h-4" />
              </div>
              <h4 className="font-semibold text-sm text-slate-800">{plant.name}</h4>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <Droplets className="w-3.5 h-3.5 text-sky-500 mt-0.5 shrink-0" />
                <span className="text-slate-600"><strong>Filters:</strong> {plant.pollutants.join(', ')}</span>
              </div>
              <div className="flex items-start gap-2">
                <Sun className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
                <span className="text-slate-600"><strong>Care:</strong> {plant.care}</span>
              </div>
              <div className="flex items-start gap-2">
                <ShoppingBag className="w-3.5 h-3.5 text-violet-500 mt-0.5 shrink-0" />
                <span className="text-slate-600"><strong>Availability:</strong> {plant.availability}</span>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-50">
              <div className="flex flex-wrap gap-1">
                {plant.pollutants.map(p => (
                  <span key={p} className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-medium">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Placement tips */}
      <div className="bg-sky-50 rounded-2xl border border-sky-200 p-5">
        <h3 className="font-bold text-sky-800 mb-3">🏡 Placement Tips for Indian Homes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-sky-900">
          <div className="flex gap-2">
            <span>🛏️</span>
            <span><strong>Bedroom:</strong> Snake Plant (releases O₂ at night) + Aloe Vera</span>
          </div>
          <div className="flex gap-2">
            <span>🍳</span>
            <span><strong>Kitchen:</strong> Money Plant + Spider Plant near windows</span>
          </div>
          <div className="flex gap-2">
            <span>🛋️</span>
            <span><strong>Living Room:</strong> Areca Palm (corner) + Peace Lily (table)</span>
          </div>
          <div className="flex gap-2">
            <span>🪴</span>
            <span><strong>Balcony:</strong> Tulsi + Boston Fern + Bamboo Palm</span>
          </div>
          <div className="flex gap-2">
            <span>💻</span>
            <span><strong>Study/WFH:</strong> Rubber Plant + small Money Plant on desk</span>
          </div>
          <div className="flex gap-2">
            <span>🚪</span>
            <span><strong>Entrance:</strong> Snake Plant (low maintenance + welcoming)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
