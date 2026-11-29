import { Leaf, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer role="contentinfo" className="bg-slate-900 text-slate-300 py-12 px-4 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" aria-hidden="true" />
            </div>
            <div>
              <span className="font-bold text-white text-base block">AeroHabit</span>
              <span className="text-xs text-slate-400 block">Sustainability & Clean Air Co-Pilot</span>
            </div>
          </div>

          <div className="text-center text-sm">
            <p className="text-slate-300 font-medium">
              Built with <Heart className="w-3.5 h-3.5 inline text-rose-500 fill-rose-500" aria-label="love" /> for{' '}
              <a
                href="https://hack2skill.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 font-bold underline underline-offset-2"
              >
                PromptWars Virtual Challenge 6
              </a>
            </p>
            <p className="text-xs mt-1 text-slate-400">
              Powered by Google Antigravity • Peer-reviewed Data: CPCB, CEA, WHO, IPCC
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/Divyanshu-P-22"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Divyanshu on GitHub"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-all hover:scale-105 shadow-sm focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
                title="Divyanshu on GitHub"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/divyanshu-prajapat-8841612a3/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Divyanshu on LinkedIn"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-950 hover:bg-sky-900 text-sky-200 hover:text-white text-xs font-semibold border border-sky-800 transition-all hover:scale-105 shadow-sm focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none"
                title="Divyanshu on LinkedIn"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.54a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>

            <div className="flex gap-4 text-xs text-slate-400 font-medium">
              <span>© {new Date().getFullYear()}</span>
              <a href="#main-content" className="hover:text-emerald-400 transition-colors">
                Back to Top
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
