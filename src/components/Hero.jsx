import React, { memo } from 'react';
import { ArrowDown, Leaf, Wind, Zap, Sprout } from 'lucide-react';

export default memo(function Hero() {
  const scrollToProfiler = () => {
    document.getElementById('profile-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Welcome and Introduction"
      className="bg-gradient-hero text-white py-20 px-4 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
        <div className="absolute top-10 left-10 animate-float">
          <Leaf className="w-16 h-16" />
        </div>
        <div className="absolute top-32 right-20 animate-float stagger-2">
          <Wind className="w-12 h-12" />
        </div>
        <div className="absolute bottom-20 left-1/4 animate-float stagger-4">
          <Sprout className="w-14 h-14" />
        </div>
        <div className="absolute bottom-10 right-1/3 animate-float stagger-3">
          <Zap className="w-10 h-10" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-emerald-200 text-sm mb-6 border border-white/10">
            <Leaf className="w-4 h-4" aria-hidden="true" />
            PromptWars Virtual – Challenge 6
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 animate-fade-in stagger-1">
          Your Personal
          <span className="block text-emerald-300">Sustainability & Clean Air</span>
          Co-Pilot
        </h1>

        <p className="text-lg md:text-xl text-emerald-100/90 max-w-2xl mx-auto mb-8 animate-fade-in stagger-2 font-medium">
          Discover your carbon footprint, improve your indoor air quality, and get
          personalized low-emission daily routines — all tailored to your Indian city,
          home setup, and lifestyle.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10 animate-fade-in stagger-3">
          {[
            { icon: '🌍', label: 'Carbon Footprint Tracker' },
            { icon: '🌬️', label: 'Indoor AQI Calculator' },
            { icon: '📅', label: 'Low-Emission Routines' },
            { icon: '🌿', label: 'Plant Recommendations' },
          ].map((feature) => (
            <div
              key={feature.label}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm text-sm font-semibold border border-white/10"
            >
              <span className="text-lg" role="img" aria-hidden="true">{feature.icon}</span>
              {feature.label}
            </div>
          ))}
        </div>

        <button
          onClick={scrollToProfiler}
          aria-label="Get Started and scroll to profiling section"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-emerald-900 font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-fade-in stagger-4 focus-visible:ring-4 focus-visible:ring-emerald-300 focus-visible:outline-none"
        >
          Get Started — It's Free
          <ArrowDown className="w-5 h-5 animate-bounce" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
});
