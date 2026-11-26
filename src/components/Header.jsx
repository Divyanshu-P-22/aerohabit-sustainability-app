import { Leaf, Menu, X, Edit3 } from 'lucide-react';
import { useState } from 'react';

export default function Header({ onEditProfile }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 glass shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-md">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-emerald-800 leading-tight">AeroHabit</h1>
            <p className="text-[10px] text-slate-500 leading-tight -mt-0.5">Sustainability & Air Quality Advisor</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          {onEditProfile && (
            <button
              onClick={onEditProfile}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-emerald-700 hover:bg-emerald-50 transition-colors"
            >
              <Edit3 className="w-4 h-4" />
              Edit Profile
            </button>
          )}
          <a
            href="https://hack2skill.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-500 hover:text-emerald-600 transition-colors"
          >
            PromptWars Virtual
          </a>
        </div>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-slate-100"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 px-4 py-3 space-y-2 bg-white">
          {onEditProfile && (
            <button
              onClick={() => { onEditProfile(); setMobileOpen(false); }}
              className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-emerald-700 hover:bg-emerald-50"
            >
              <Edit3 className="w-4 h-4" />
              Edit Profile
            </button>
          )}
          <a
            href="https://hack2skill.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block px-4 py-2 text-sm text-slate-500 hover:text-emerald-600"
          >
            PromptWars Virtual
          </a>
        </div>
      )}
    </header>
  );
}
