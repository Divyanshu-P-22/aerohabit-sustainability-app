import { Leaf, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-white">AeroHabit</span>
              <span className="text-xs block text-slate-500">Sustainability & Air Quality Advisor</span>
            </div>
          </div>

          <div className="text-center text-sm">
            <p>
              Built with <Heart className="w-3.5 h-3.5 inline text-rose-400" /> for{' '}
              <a href="https://hack2skill.com" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300">
                PromptWars Virtual Challenge 6
              </a>
            </p>
            <p className="text-xs mt-1 text-slate-500">
              Powered by Google Antigravity • Data sources: CPCB, WHO, IPCC
            </p>
          </div>

          <div className="flex gap-4 text-xs">
            <span className="text-slate-500">© {new Date().getFullYear()}</span>
            <a href="#" className="hover:text-emerald-400 transition-colors">About</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Methodology</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
