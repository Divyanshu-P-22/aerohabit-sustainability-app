import React, { memo } from 'react';
import { AIR_PURIFYING_PLANTS } from '../data/constants';
import { Leaf, Droplets, Sun, ShoppingBag } from 'lucide-react';
import { getAQICategory } from '../utils/calculations';

export default memo(function PlantAdvisor({ indoorAQI }) {
  const aqiCat = getAQICategory(indoorAQI);
  const recommendedCount = indoorAQI > 150 ? 8 : indoorAQI > 100 ? 6 : 4;

  return (
    <div className="space-y-6 animate-fade-in" id="indoor-plant-advisor-container">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Leaf className="w-6 h-6 text-emerald-600" aria-hidden="true" />
          NASA-Backed Indoor Plant Advisor
        </h3>
        <p className="text-sm font-medium text-slate-600 mt-1">
          NASA-proven air-purifying cultivars suitable for Indian households • Based on your Indoor AQI:{' '}
          <span className="font-bold" style={{ color: aqiCat.color }}>
            {indoorAQI} ({aqiCat.label})
          </span>
        </p>
      </div>

      {/* Recommendation banner */}
      <div
        role="region"
        aria-label={`Target recommendation: at least ${recommendedCount} plants`}
        className="bg-emerald-50 rounded-3xl border border-emerald-200 p-6 flex flex-col md:flex-row items-center gap-4 shadow-sm"
      >
        <div className="text-5xl animate-float" role="img" aria-label="Seedling">🌱</div>
        <div>
          <h4 className="font-bold text-emerald-950 text-base md:text-lg">
            We recommend at least {recommendedCount} air-purifying plants for your home
          </h4>
          <p className="text-sm font-medium text-emerald-800 mt-1 leading-relaxed">
            Based on your indoor AQI of {indoorAQI}, adding {recommendedCount}+ living bio-filters from the catalog below
            can drop indoor fine particulate exposure by <strong>12–20 AQI points</strong> and elevate oxygenation.
          </p>
        </div>
      </div>

      {/* Accessible Plant cards list */}
      <ul
        role="list"
        aria-label="Recommended air-purifying plant varieties"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {AIR_PURIFYING_PLANTS.map((plant, i) => (
          <li
            key={plant.name}
            role="listitem"
            className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all animate-slide-up flex flex-col justify-between"
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                  <Leaf className="w-4 h-4" aria-hidden="true" />
                </div>
                <h4 className="font-bold text-sm text-slate-900">{plant.name}</h4>
              </div>

              <div className="space-y-2 text-xs font-medium">
                <div className="flex items-start gap-2 text-slate-700">
                  <Droplets className="w-3.5 h-3.5 text-sky-600 mt-0.5 shrink-0" aria-hidden="true" />
                  <span><strong>Filters:</strong> {plant.pollutants.join(', ')}</span>
                </div>
                <div className="flex items-start gap-2 text-slate-700">
                  <Sun className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" aria-hidden="true" />
                  <span><strong>Care:</strong> {plant.care}</span>
                </div>
                <div className="flex items-start gap-2 text-slate-700">
                  <ShoppingBag className="w-3.5 h-3.5 text-violet-600 mt-0.5 shrink-0" aria-hidden="true" />
                  <span><strong>Local Availability:</strong> {plant.availability}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100">
              <div className="flex flex-wrap gap-1" aria-label={`Pollutants filtered by ${plant.name}`}>
                {plant.pollutants.map((p) => (
                  <span
                    key={p}
                    className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Placement tips */}
      <div className="bg-sky-50 rounded-3xl border border-sky-200 p-6">
        <h4 className="font-bold text-sky-950 mb-3">🏡 Optimal Room-by-Room Placement</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm font-medium text-sky-950">
          <div className="flex gap-2">
            <span aria-hidden="true">🛏️</span>
            <span><strong>Bedroom:</strong> Snake Plant (releases O₂ at night) + Aloe Vera</span>
          </div>
          <div className="flex gap-2">
            <span aria-hidden="true">🍳</span>
            <span><strong>Kitchen:</strong> Money Plant + Spider Plant near windows</span>
          </div>
          <div className="flex gap-2">
            <span aria-hidden="true">🛋️</span>
            <span><strong>Living Room:</strong> Areca Palm (corner) + Peace Lily (table)</span>
          </div>
          <div className="flex gap-2">
            <span aria-hidden="true">🪴</span>
            <span><strong>Balcony:</strong> Tulsi + Boston Fern + Bamboo Palm</span>
          </div>
        </div>
      </div>
    </div>
  );
});
