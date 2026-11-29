import { Leaf, Menu, X, Edit3 } from 'lucide-react';
import { useState } from 'react';

export default function Header({ onEditProfile }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header role="banner" className="sticky top-0 z-40 glass shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-md">
            <Leaf className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <div>
            <span className="text-lg font-black text-emerald-900 leading-tight block">AeroHabit</span>
            <span className="text-[10px] font-semibold text-slate-600 leading-tight -mt-0.5 block">
              Sustainability & Clean Air Co-Pilot
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3">
          {onEditProfile && (
            <button
              onClick={onEditProfile}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-800 hover:bg-emerald-50 transition-colors focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:outline-none"
            >
              <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
              Edit Profile
            </button>
          )}

          <a
            href="https://github.com/Divyanshu-P-22"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Divyanshu on GitHub"
            className="p-2 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:outline-none"
            title="GitHub Profile"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/divyanshu-prajapat-8841612a3/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Divyanshu on LinkedIn"
            className="p-2 rounded-xl text-slate-700 hover:text-sky-700 hover:bg-sky-50 transition-colors focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:outline-none"
            title="LinkedIn Profile"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.54a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26z" />
            </svg>
          </a>

          <a
            href="https://hack2skill.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-slate-600 hover:text-emerald-700 transition-colors pl-2.5 border-l border-slate-300 focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:outline-none"
          >
            PromptWars Virtual
          </a>
        </div>

        <button
          className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:outline-none"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 px-4 py-3 space-y-2.5 bg-white shadow-lg">
          {onEditProfile && (
            <button
              onClick={() => {
                onEditProfile();
                setMobileOpen(false);
              }}
              className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-emerald-800 hover:bg-emerald-50"
            >
              <Edit3 className="w-4 h-4" aria-hidden="true" />
              Edit Profile
            </button>
          )}

          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
            <a
              href="https://github.com/Divyanshu-P-22"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Divyanshu on GitHub"
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/divyanshu-prajapat-8841612a3/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Divyanshu on LinkedIn"
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 text-xs font-bold"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.54a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>

          <a
            href="https://hack2skill.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block px-4 py-2 text-xs font-semibold text-slate-600 hover:text-emerald-700"
          >
            PromptWars Virtual
          </a>
        </div>
      )}
    </header>
  );
}
