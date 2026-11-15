import React from 'react';
import { Rocket, ShieldCheck, Heart, ExternalLink, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-space-950 border-t border-slate-900 mt-auto py-10 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Col */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <Rocket className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-white tracking-tight">OUTPOST ODYSSEY</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Interactive Educational Space Survival & Resource Management Game. Designed for the NASA Space Apps Challenge 2026.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Safe for Junior Astronauts (No ads, no data collection)</span>
            </div>
          </div>

          {/* Educational Modules */}
          <div>
            <h4 className="font-display font-semibold text-xs text-slate-200 uppercase tracking-wider mb-3">
              Learning Focus
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li className="hover:text-sky-300 transition-colors">Closed-Loop Life Support (ECLSS)</li>
              <li className="hover:text-sky-300 transition-colors">In-Situ Resource Utilization (ISRU)</li>
              <li className="hover:text-sky-300 transition-colors">Solar Flare & CME Radiation Defense</li>
              <li className="hover:text-sky-300 transition-colors">Microgravity Biological Adaptation</li>
              <li className="hover:text-sky-300 transition-colors">Planetary Microgrid Power Balancing</li>
            </ul>
          </div>

          {/* Authentic NASA Sources */}
          <div>
            <h4 className="font-display font-semibold text-xs text-slate-200 uppercase tracking-wider mb-3">
              NASA Data Sources
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a
                  href="https://ccmc.gsfc.nasa.gov/tools/DONKI/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sky-300 transition-colors"
                >
                  <span>NASA DONKI Space Weather</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://osdr.nasa.gov/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sky-300 transition-colors"
                >
                  <span>NASA Open Science Data (OSDR)</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.nasa.gov/humans-in-space/artemis/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sky-300 transition-colors"
                >
                  <span>NASA Artemis Lunar Program</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://mars.nasa.gov/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sky-300 transition-colors"
                >
                  <span>NASA Mars Exploration</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          {/* Mission Note */}
          <div className="space-y-2">
            <h4 className="font-display font-semibold text-xs text-slate-200 uppercase tracking-wider mb-3">
              Mission Motto
            </h4>
            <blockquote className="border-l-2 border-sky-500/50 pl-3 italic text-xs text-slate-300">
              "Surviving in space is not simply about reaching another planet. It is about making thousands of interconnected decisions to keep human beings alive."
            </blockquote>
            <p className="text-[11px] text-slate-500 pt-2">
              Created with <Heart className="w-3 h-3 inline text-rose-500 mx-0.5 fill-current" /> for future space explorers.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>© 2026 Outpost Odyssey Team. NASA Space Apps Challenge 2026.</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              <span>Target Platform: Web / Vercel</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

