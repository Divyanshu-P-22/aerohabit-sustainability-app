import React, { useState } from 'react';
import { Wind, Wrench, ShieldCheck, Clock, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

const HACKS_DATA = [
  {
    id: 'corsi-rosenthal',
    title: 'DIY Corsi-Rosenthal / Box-Fan HEPA Hack',
    category: 'Purification',
    badge: 'Save ₹12,000+',
    icon: '📦',
    summary: 'Build a high-CADR air purifier using a 20-inch standard box fan and 4 MERV-13 filters.',
    cost: '₹1,500 – ₹2,200',
    commercialCost: '₹14,000 – ₹20,000',
    reduction: 'Cuts PM2.5 & PM10 by 85–90%',
    steps: [
      'Tape 4 MERV-13 furnace filters into a cube with airflow facing inwards.',
      'Tape a cardboard square at the bottom to form the base.',
      'Mount a 20-inch box fan facing upwards on top and seal all corners with duct tape.',
      'Run at medium speed: delivers >400 CFM clean air delivery rate (CADR).'
    ]
  },
  {
    id: 'ventilation-window',
    title: 'Smog-Inversion Ventilation Timing',
    category: 'Ventilation',
    badge: 'Zero Cost',
    icon: '🪟',
    summary: 'Time natural ventilation to daily atmospheric boundary layer expansion to avoid vehicular smog.',
    cost: '₹0 (Free)',
    commercialCost: 'N/A',
    reduction: 'Avoids 40–60% outdoor smog infiltration',
    steps: [
      'KEEP WINDOWS SHUT during 7:00 AM – 10:30 AM and 6:30 PM – 9:30 PM (peak vehicular emissions & thermal trapping).',
      'OPEN OPPOSITE WINDOWS between 12:30 PM – 3:30 PM for 25 minutes (solar heating lifts boundary layer, lowest daily PM2.5).',
      'Create cross-breeze using a pedestal fan placed 3 feet from the window facing outwards to exhaust indoor CO2.'
    ]
  },
  {
    id: 'wet-mopping',
    title: 'Microfiber Wet-Mopping vs. Vacuum Dust Spikes',
    category: 'Surface Hygiene',
    badge: 'Zero Cost',
    icon: '🧹',
    summary: 'Dry sweeping and standard non-HEPA vacuums aerosolize settled fine particles into breathing zones.',
    cost: '₹150 for microfiber cloth',
    commercialCost: '₹8,000 for HEPA vacuum',
    reduction: 'Reduces resuspension by 70%',
    steps: [
      'Avoid dry broom sweeping (jhaddoo) indoors during poor AQI days—it kicks up settled PM10.',
      'Use a damp microfiber mop with plain water or diluted vinegar.',
      'Wipe hard surfaces from top-to-bottom so dust falls to the floor before mopping.'
    ]
  },
  {
    id: 'cooking-exhaust',
    title: 'Kitchen NO₂ & Ultrafine Particle Barrier',
    category: 'Cooking',
    badge: 'Health High-Impact',
    icon: '🍳',
    summary: 'Gas burners produce dangerous levels of Nitrogen Dioxide (NO2) and Carbon Monoxide (CO).',
    cost: '₹0 habit change',
    commercialCost: '₹15,000 electronic air scrubber',
    reduction: 'Reduces kitchen PM2.5 by 65%',
    steps: [
      'Always cook with lids on pots: reduces cooking time by 25% and cuts gaseous LPG combustion by ~20%.',
      'Turn ON exhaust fan 60 seconds BEFORE lighting the stove and leave it on for 5 minutes after cooking.',
      'Cook on back burners when possible (they capture 30% more cooking fumes under range hoods).'
    ]
  }
];

export default function IndoorAirHacks({ indoorAQI, outdoorAQI }) {
  const [selectedHack, setSelectedHack] = useState(HACKS_DATA[0]);
  const [completedHacks, setCompletedHacks] = useState({});

  const toggleComplete = (id) => {
    setCompletedHacks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 animate-fade-in" id="clean-air-hacks-container">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Wrench className="w-6 h-6 text-emerald-600" aria-hidden="true" />
            Practical Clean Air Hacks & Toolkit
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Low-cost, physics-backed interventions to dramatically improve indoor air quality without expensive appliances.
          </p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
          <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
          <span>Active IAQ Target: &lt; 60 AQI</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hack selector list */}
        <div className="space-y-3" role="tablist" aria-label="Indoor air hacks selector">
          {HACKS_DATA.map((hack) => {
            const isSelected = selectedHack.id === hack.id;
            const isDone = completedHacks[hack.id];

            return (
              <button
                key={hack.id}
                role="tab" id={`hack-tab-${hack.id}`} aria-selected={isSelected} aria-controls={`hack-panel-${hack.id}`} onClick={() => setSelectedHack(hack)}
                className={`w-full text-left p-4 rounded-2xl border transition-all text-slate-800 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                  isSelected
                    ? 'bg-white border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                    : 'bg-white/80 border-slate-200 hover:border-emerald-300 hover:bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl" role="img" aria-label={hack.category}>
                      {hack.icon}
                    </span>
                    <div>
                      <h4 className="font-semibold text-sm text-slate-800">{hack.title}</h4>
                      <span className="text-xs text-slate-500">{hack.category}</span>
                    </div>
                  </div>
                  {isDone && (
                    <span className="p-1 rounded-full bg-emerald-100 text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  )}
                </div>

                <div className="mt-2.5 flex items-center justify-between text-xs">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-medium">
                    {hack.badge}
                  </span>
                  <span className="text-emerald-700 font-semibold">{hack.reduction}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Hack Deep Dive */}
        <div role="tabpanel" id={`hack-panel-${selectedHack.id}`} aria-labelledby={`hack-tab-${selectedHack.id}`} className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  {selectedHack.category} Hack
                </span>
                <h4 className="text-xl font-bold text-slate-900 mt-1">{selectedHack.title}</h4>
              </div>

              <button
                onClick={() => toggleComplete(selectedHack.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                  completedHacks[selectedHack.id]
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>{completedHacks[selectedHack.id] ? 'Implemented' : 'Mark as Implemented'}</span>
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-6">{selectedHack.summary}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                <span className="text-xs font-semibold text-emerald-800">DIY Material Cost</span>
                <div className="text-lg font-bold text-emerald-900 mt-0.5">{selectedHack.cost}</div>
                <span className="text-[11px] text-emerald-700">Commercial equivalent: {selectedHack.commercialCost}</span>
              </div>
              <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100">
                <span className="text-xs font-semibold text-sky-800">Measured Air Quality Impact</span>
                <div className="text-lg font-bold text-sky-900 mt-0.5">{selectedHack.reduction}</div>
                <span className="text-[11px] text-sky-700">Targeting PM2.5, PM10 & VOCs</span>
              </div>
            </div>

            <h5 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              Step-by-Step Implementation Guide
            </h5>

            <ol className="space-y-2.5 text-xs md:text-sm text-slate-700">
              {selectedHack.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center shrink-0 text-xs mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>💡 Pro Tip: Combine DIY HEPA filtration with NASA plant bio-filters for maximum synergy.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
