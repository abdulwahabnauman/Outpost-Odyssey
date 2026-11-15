import React, { useState } from 'react';
import {
  Sun,
  Radio,
  ExternalLink,
  Dna,
  RefreshCw,
  HelpCircle,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { OSDR_RESEARCH_DATABASE } from '../../data/osdr';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';

export const SciencePage: React.FC = () => {
  const { spaceWeather, isLoadingWeather, loadInitialData } = useGameStore();
  const [activeTab, setActiveTab] = useState<'donki' | 'osdr' | 'artemis'>('donki');

  return (
    <div className="w-full min-h-screen bg-space-950 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <Badge variant="purple" size="md">
            NASA Science & Open Data
          </Badge>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Authentic Space Science
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-sans">
            Outpost Odyssey integrates real-world heliophysics notifications from NASA DONKI and space biology investigations from the NASA Open Science Data Repository (OSDR).
          </p>
        </div>

        {/* Science Tabs */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => setActiveTab('donki')}
            className={`px-4 py-2 rounded-xl font-display text-xs font-bold transition-all ${
              activeTab === 'donki'
                ? 'bg-amber-500 text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.3)]'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            NASA DONKI Space Weather
          </button>
          <button
            onClick={() => setActiveTab('osdr')}
            className={`px-4 py-2 rounded-xl font-display text-xs font-bold transition-all ${
              activeTab === 'osdr'
                ? 'bg-purple-500 text-slate-950 shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            NASA OSDR Space Biology
          </button>
          <button
            onClick={() => setActiveTab('artemis')}
            className={`px-4 py-2 rounded-xl font-display text-xs font-bold transition-all ${
              activeTab === 'artemis'
                ? 'bg-sky-500 text-slate-950 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Artemis & Mars Missions
          </button>
        </div>

        {/* TAB 1: NASA DONKI */}
        {activeTab === 'donki' && (
          <div className="space-y-6">
            {/* Top Telemetry Summary Banner */}
            <div className="p-6 rounded-3xl bg-space-900/80 border border-amber-500/30 backdrop-blur-md space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-amber-950/60 border border-amber-500/40 text-amber-400">
                    <Sun className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display font-bold text-lg text-white">
                        Heliophysics Space Weather Briefing
                      </h3>
                      <Badge variant="cyan" size="sm">
                        {spaceWeather.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    <span className="text-xs font-mono text-slate-400">
                      Retrieved: {new Date(spaceWeather.retrievedAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                <Button
                  variant="glass"
                  size="sm"
                  onClick={loadInitialData}
                  isLoading={isLoadingWeather}
                  icon={<RefreshCw className="w-3.5 h-3.5" />}
                >
                  Refresh Live Telemetry
                </Button>
              </div>

              {/* Status and Hazard Calculation */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs pt-3 border-t border-slate-800">
                <div className="p-3 rounded-xl bg-black/40 border border-slate-800">
                  <span className="text-[10px] text-slate-400">Calculated Solar Hazard Level</span>
                  <p className="font-bold text-amber-400 uppercase text-sm mt-0.5">
                    {spaceWeather.calculatedHazardLevel}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-slate-800">
                  <span className="text-[10px] text-slate-400">Simulation Hazard Multiplier</span>
                  <p className="font-bold text-slate-100 text-sm mt-0.5">
                    {spaceWeather.hazardMultiplier}x Cosmic Ray Baseline
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-slate-800">
                  <span className="text-[10px] text-slate-400">Database Source</span>
                  <a
                    href={spaceWeather.attribution.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-sky-400 text-sm mt-0.5 inline-flex items-center gap-1 hover:underline"
                  >
                    <span>NASA DONKI API</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Educational Disclaimer */}
              <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-500/25 text-xs text-sky-300 font-sans flex items-start gap-2">
                <HelpCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Scientific Accuracy Notice:</strong> {spaceWeather.scientificDisclaimer}
                </span>
              </div>
            </div>

            {/* Recent Observed Flares & CMEs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Solar Flares List */}
              <div className="p-5 rounded-2xl bg-space-900/60 border border-slate-800 space-y-3">
                <h4 className="font-display font-bold text-sm text-slate-200 flex items-center gap-2">
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Recent Solar Flares (FLR)</span>
                </h4>
                <div className="space-y-2">
                  {spaceWeather.flares.map((flare) => (
                    <div
                      key={flare.flrID}
                      className="p-3 rounded-xl bg-space-950/80 border border-slate-800/80 font-mono text-xs flex items-center justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-amber-400 text-sm">
                            Class {flare.classType}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            Region #{flare.activeRegionNum || 'N/A'}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          Peak: {new Date(flare.peakTime).toUTCString()}
                        </span>
                      </div>
                      <a
                        href={flare.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sky-400 hover:text-sky-300"
                        title="View DONKI Record"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coronal Mass Ejections (CME) */}
              <div className="p-5 rounded-2xl bg-space-900/60 border border-slate-800 space-y-3">
                <h4 className="font-display font-bold text-sm text-slate-200 flex items-center gap-2">
                  <Radio className="w-4 h-4 text-orange-400" />
                  <span>Coronal Mass Ejections (CME)</span>
                </h4>
                <div className="space-y-2">
                  {spaceWeather.cmeEvents.map((cme) => {
                    const analysis = cme.cmeAnalyses?.[0];
                    return (
                      <div
                        key={cme.activityID}
                        className="p-3 rounded-xl bg-space-950/80 border border-slate-800/80 font-mono text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-orange-400 text-sm">
                            Speed: {analysis?.speed ? `${analysis.speed} km/s` : 'Analyzing'}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            Start: {new Date(cme.startTime).toUTCString()}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 font-sans line-clamp-2">
                          {cme.note || 'Interplanetary plasma propagation observed.'}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: NASA OSDR (Open Science Data Repository) */}
        {activeTab === 'osdr' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-purple-950/20 border border-purple-500/30 text-xs text-purple-300 font-sans flex items-start gap-2">
              <Dna className="w-4 h-4 flex-shrink-0 mt-0.5 text-purple-400" />
              <span>
                <strong>NASA Open Science Data Repository (OSDR):</strong> Curated peer-reviewed findings studying how astronaut DNA, immune cells, bones, and hydroponic plants adapt to prolonged deep space exposure.
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {OSDR_RESEARCH_DATABASE.map((card) => (
                <div
                  key={card.id}
                  className="p-5 rounded-2xl bg-space-900/80 border border-slate-800 hover:border-purple-500/40 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <Badge variant="purple" size="sm">
                      {card.category.replace('_', ' ')}
                    </Badge>
                    <a
                      href={card.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono text-purple-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>{card.osdrDatasetId}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <h4 className="font-display font-bold text-sm text-slate-100">
                    {card.title}
                  </h4>
                  <p className="text-[11px] font-mono text-slate-400 line-clamp-1">
                    Study: {card.investigationTitle}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {card.summary}
                  </p>

                  <div className="p-2.5 rounded-lg bg-black/40 border border-slate-800 text-xs font-sans text-emerald-300 space-y-1">
                    <strong>Key Scientific Finding:</strong>
                    <p>{card.findings}</p>
                  </div>

                  <div className="pt-1 text-[11px] font-mono text-sky-400">
                    Applied in Outpost Odyssey: {card.gameApplication}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ARTEMIS & MARS PROGRAM OVERVIEWS */}
        {activeTab === 'artemis' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Artemis Card */}
            <div className="p-6 rounded-3xl bg-space-900/80 border border-sky-500/30 space-y-4">
              <Badge variant="cyan" size="sm">
                NASA Artemis Program
              </Badge>
              <h3 className="font-display font-bold text-2xl text-white">
                Humanity Returns to the Moon
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                The Artemis campaign will land the first woman and first person of color on the lunar surface, exploring more of the Moon than ever before. With the Lunar Gateway space station and Artemis Base Camp at the South Pole, NASA is establishing sustainable, long-term human exploration to prepare for missions to Mars.
              </p>
              <ul className="space-y-2 text-xs font-mono text-slate-300 pt-2 border-t border-slate-800">
                <li>• Target Landing: Lunar South Pole (Shackleton Crater)</li>
                <li>• Water Source: Permanently shadowed ice craters</li>
                <li>• Power: Vertical solar arrays and Kilopower nuclear reactor</li>
                <li>• Habitats: Pressurized rovers and surface habitat modules</li>
              </ul>
              <div className="pt-2">
                <a
                  href="https://www.nasa.gov/humans-in-space/artemis/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400 hover:text-sky-300 font-bold"
                >
                  <span>Learn more at NASA Artemis</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Mars Exploration Card */}
            <div className="p-6 rounded-3xl bg-space-900/80 border border-orange-500/30 space-y-4">
              <Badge variant="orange" size="sm">
                NASA Mars Exploration Program
              </Badge>
              <h3 className="font-display font-bold text-2xl text-white">
                The Journey to Mars
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                NASA’s rovers (Curiosity, Perseverance) and orbiters have confirmed that Mars was once warm, wet, and potentially habitable. Future crewed Mars missions will bridge interplanetary distances, demanding autonomous life-support loops and in-situ oxygen generation.
              </p>
              <ul className="space-y-2 text-xs font-mono text-slate-300 pt-2 border-t border-slate-800">
                <li>• Primary Site: Jezero Crater ancient river delta</li>
                <li>• Oxygen ISRU: Tested by MOXIE (122 grams produced)</li>
                <li>• Dust Mitigation: Sealed mechanical airlocks & electrostatics</li>
                <li>• Communication Delay: 4 to 24 minutes each way</li>
              </ul>
              <div className="pt-2">
                <a
                  href="https://mars.nasa.gov/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-orange-400 hover:text-orange-300 font-bold"
                >
                  <span>Learn more at NASA Mars</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
