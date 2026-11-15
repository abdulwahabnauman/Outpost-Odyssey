import React, { useState, useEffect } from 'react';
import {
  Wind,
  Sun,
  BatteryCharging,
  Droplets,
  Sprout,
  ShieldAlert,
  Microscope,
  Radio,
  HeartPulse,
  Home,
  Wrench,
  ArrowUpCircle,
  Power,
  Info,
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { BUILDING_BLUEPRINTS } from '../../data/buildings';
import { BuildingState, BuildingType } from '../../types/game';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { soundFx } from '../../services/audioService';

interface BuildingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  selectedBuilding: BuildingState | null;
}

export const BuildingPanel: React.FC<BuildingPanelProps> = ({
  isOpen,
  onClose,
  selectedBuilding,
}) => {
  const {
    resources,
    buildings,
    constructBuilding,
    upgradeBuilding,
    repairBuilding,
    toggleBuildingEnabled,
    destination,
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<'inspect' | 'construct'>('construct');
  const [inspectedBuildingId, setInspectedBuildingId] = useState<string | null>(null);
  const [selectedConstructType, setSelectedConstructType] = useState<BuildingType>('life_support');

  useEffect(() => {
    if (selectedBuilding) {
      setInspectedBuildingId(selectedBuilding.id);
      setActiveTab('inspect');
    } else {
      setActiveTab('construct');
    }
  }, [selectedBuilding, isOpen]);

  const isMars = destination === 'mars';
  const blueprintKeys = Object.keys(BUILDING_BLUEPRINTS) as BuildingType[];

  const getBuildingIcon = (type: BuildingType) => {
    switch (type) {
      case 'life_support':
        return <Wind className="w-5 h-5 text-sky-400" />;
      case 'solar_array':
        return <Sun className="w-5 h-5 text-amber-400" />;
      case 'battery_storage':
        return <BatteryCharging className="w-5 h-5 text-emerald-400" />;
      case 'water_recycler':
        return <Droplets className="w-5 h-5 text-cyan-400" />;
      case 'greenhouse':
        return <Sprout className="w-5 h-5 text-emerald-400" />;
      case 'radiation_shield':
        return <ShieldAlert className="w-5 h-5 text-purple-400" />;
      case 'research_lab':
        return <Microscope className="w-5 h-5 text-fuchsia-400" />;
      case 'comm_array':
        return <Radio className="w-5 h-5 text-indigo-400" />;
      case 'medical_bay':
        return <HeartPulse className="w-5 h-5 text-rose-400" />;
      case 'habitat_module':
        return <Home className="w-5 h-5 text-amber-300" />;
    }
  };

  const activeInspectBuilding =
    buildings.find((b) => b.id === inspectedBuildingId) ||
    selectedBuilding ||
    (buildings.length > 0 ? buildings[0] : null);

  const activeBlueprint = BUILDING_BLUEPRINTS[selectedConstructType];
  const canAffordConstruct = resources.supplies.current >= activeBlueprint.baseCost.supplies;

  const currentUpgradeCost = activeInspectBuilding
    ? Math.round(
        BUILDING_BLUEPRINTS[activeInspectBuilding.type].baseCost.supplies *
          BUILDING_BLUEPRINTS[activeInspectBuilding.type].upgradeCostMultiplier *
          activeInspectBuilding.level
      )
    : 0;

  const canAffordUpgrade =
    activeInspectBuilding &&
    activeInspectBuilding.level < activeInspectBuilding.maxLevel &&
    resources.supplies.current >= currentUpgradeCost;

  const repairCost = activeInspectBuilding
    ? Math.max(5, Math.round(((100 - activeInspectBuilding.health) / 100) * 15))
    : 0;
  const canAffordRepair =
    activeInspectBuilding &&
    activeInspectBuilding.health < 98 &&
    resources.supplies.current >= repairCost;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Outpost Engineering & Construction"
      subtitle={`Available Supplies: ${resources.supplies.current} MAT`}
      icon={<Wrench className="w-5 h-5" />}
      maxWidth="2xl"
      variant={isMars ? 'mars' : 'lunar'}
    >
      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('construct')}
          className={`px-4 py-2 rounded-lg font-display text-xs font-semibold transition-all ${
            activeTab === 'construct'
              ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-[0_0_10px_rgba(56,189,248,0.2)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          Construct New Facility
        </button>
        {activeInspectBuilding && (
          <button
            onClick={() => setActiveTab('inspect')}
            className={`px-4 py-2 rounded-lg font-display text-xs font-semibold transition-all ${
              activeTab === 'inspect'
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-[0_0_10px_rgba(56,189,248,0.2)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            Manage Existing ({buildings.length})
          </button>
        )}
      </div>

      {/* CONSTRUCT TAB */}
      {activeTab === 'construct' && (
        <div className="space-y-4">
          {/* Blueprint Selector Carousel / Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {blueprintKeys.map((type) => {
              const bp = BUILDING_BLUEPRINTS[type];
              const isSelected = selectedConstructType === type;
              return (
                <button
                  key={type}
                  onClick={() => setSelectedConstructType(type)}
                  className={`p-2.5 rounded-xl border text-left flex flex-col items-center justify-center gap-1.5 transition-all ${
                    isSelected
                      ? 'bg-sky-950/80 border-sky-400 text-sky-200 shadow-[0_0_12px_rgba(56,189,248,0.3)]'
                      : 'bg-space-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div className="p-1 rounded-lg bg-black/40">{getBuildingIcon(type)}</div>
                  <span className="text-[11px] font-mono font-medium text-center line-clamp-1">
                    {bp.name.split(' ')[0]}
                  </span>
                  <span className="text-[10px] font-mono text-amber-400 font-bold">
                    {bp.baseCost.supplies} MAT
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Blueprint Detail Card */}
          <div className="p-4 rounded-xl bg-space-950/80 border border-slate-800 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-sky-950/70 border border-sky-500/30">
                  {getBuildingIcon(activeBlueprint.type)}
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-slate-100">
                    {activeBlueprint.name}
                  </h4>
                  <Badge variant="cyan" size="sm">
                    {activeBlueprint.category}
                  </Badge>
                </div>
              </div>

              <div className="text-right font-mono">
                <span className="text-xs text-slate-400">Construction Cost</span>
                <p className="text-lg font-bold text-amber-400">
                  {activeBlueprint.baseCost.supplies} Supplies
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {activeBlueprint.description}
            </p>

            {/* Power and Resource Flow Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono pt-2 border-t border-slate-800">
              <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px]">Power Demand</span>
                <p className="font-bold text-slate-200">
                  {activeBlueprint.statsByLevel[0].powerProduction > 0
                    ? `+${activeBlueprint.statsByLevel[0].powerProduction} kWh Gen`
                    : `-${activeBlueprint.statsByLevel[0].powerConsumption} kWh Drain`}
                </p>
              </div>

              <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px]">Daily Production</span>
                <p className="font-bold text-emerald-400">
                  {activeBlueprint.statsByLevel[0].resourceProduction.oxygen
                    ? `+${activeBlueprint.statsByLevel[0].resourceProduction.oxygen} O₂/day`
                    : activeBlueprint.statsByLevel[0].resourceProduction.water
                    ? `+${activeBlueprint.statsByLevel[0].resourceProduction.water} Water/day`
                    : activeBlueprint.statsByLevel[0].resourceProduction.food
                    ? `+${activeBlueprint.statsByLevel[0].resourceProduction.food} Food/day`
                    : activeBlueprint.statsByLevel[0].resourceProduction.research
                    ? `+${activeBlueprint.statsByLevel[0].resourceProduction.research} Sci/day`
                    : activeBlueprint.statsByLevel[0].shieldContribution
                    ? `+${activeBlueprint.statsByLevel[0].shieldContribution}% Shield`
                    : 'Infrastructure'}
                </p>
              </div>

              <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px]">Max Upgrade Level</span>
                <p className="font-bold text-sky-400">Level {activeBlueprint.maxLevel}</p>
              </div>

              <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px]">Status</span>
                <p
                  className={`font-bold ${
                    canAffordConstruct ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {canAffordConstruct ? 'Ready to Deploy' : 'Need More Supplies'}
                </p>
              </div>
            </div>

            {/* Educational Fact Note */}
            <div className="p-3 rounded-lg bg-sky-950/30 border border-sky-500/20 text-xs text-sky-300 font-sans flex items-start gap-2">
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>
                <strong>NASA Real-World Science:</strong> {activeBlueprint.educationalFact}
              </span>
            </div>

            {/* Build Button */}
            <div className="pt-2 flex justify-end">
              <Button
                variant={isMars ? 'mars' : 'lunar'}
                size="md"
                disabled={!canAffordConstruct}
                onClick={() => {
                  soundFx.playConstruct();
                  constructBuilding(activeBlueprint.type);
                  onClose();
                }}
              >
                Build {activeBlueprint.name} ({activeBlueprint.baseCost.supplies} MAT)
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* INSPECT & MANAGE TAB */}
      {activeTab === 'inspect' && activeInspectBuilding && (
        <div className="space-y-4">
          {/* Facility Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {buildings.map((b) => (
              <button
                key={b.id}
                onClick={() => {
                  soundFx.playClick();
                  setInspectedBuildingId(b.id);
                }}
                className={`px-3 py-2 rounded-xl border flex items-center gap-2 flex-shrink-0 text-xs font-mono transition-all ${
                  activeInspectBuilding.id === b.id
                    ? 'bg-sky-950 border-sky-400 text-sky-200 shadow-[0_0_10px_rgba(56,189,248,0.3)]'
                    : 'bg-space-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {getBuildingIcon(b.type)}
                <span>
                  {b.name.split(' ')[0]} L{b.level}
                </span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    b.health > 70 ? 'bg-emerald-400' : b.health > 35 ? 'bg-amber-400' : 'bg-rose-400'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Inspect Card */}
          <div className="p-4 rounded-xl bg-space-950/80 border border-slate-800 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-sky-950/70 border border-sky-500/30">
                  {getBuildingIcon(activeInspectBuilding.type)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-display font-bold text-base text-slate-100">
                      {activeInspectBuilding.name}
                    </h4>
                    <Badge variant="cyan" size="sm">
                      Level {activeInspectBuilding.level}/{activeInspectBuilding.maxLevel}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">
                    Structural Integrity: {activeInspectBuilding.health}% • Condition:{' '}
                    <span className="uppercase text-emerald-400 font-bold">
                      {activeInspectBuilding.condition}
                    </span>
                  </p>
                </div>
              </div>

              {/* Power Toggle Button */}
              <button
                onClick={() => {
                  soundFx.playPowerClick();
                  toggleBuildingEnabled(activeInspectBuilding.id);
                }}
                className={`p-2 rounded-xl border flex items-center gap-1.5 text-xs font-mono font-bold transition-all ${
                  activeInspectBuilding.enabled
                    ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                    : 'bg-slate-900 border-slate-700 text-slate-500'
                }`}
                title="Toggle power to module"
              >
                <Power className="w-4 h-4" />
                <span>{activeInspectBuilding.enabled ? 'ONLINE' : 'OFFLINE'}</span>
              </button>
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-3 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px]">Power Load</span>
                <p className="font-bold text-slate-200 mt-0.5">
                  {activeInspectBuilding.powerProduction > 0
                    ? `+${activeInspectBuilding.powerProduction} kWh Produced`
                    : `-${activeInspectBuilding.powerConsumption} kWh Consumed`}
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px]">Active Production</span>
                <p className="font-bold text-emerald-400 mt-0.5">
                  {activeInspectBuilding.resourceProduction.oxygen
                    ? `+${activeInspectBuilding.resourceProduction.oxygen} O₂/day`
                    : activeInspectBuilding.resourceProduction.water
                    ? `+${activeInspectBuilding.resourceProduction.water} Water/day`
                    : activeInspectBuilding.resourceProduction.food
                    ? `+${activeInspectBuilding.resourceProduction.food} Food/day`
                    : activeInspectBuilding.resourceProduction.research
                    ? `+${activeInspectBuilding.resourceProduction.research} Sci/day`
                    : 'Nominal'}
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px]">Maintenance Needed</span>
                <p className="font-bold text-amber-400 mt-0.5">
                  {activeInspectBuilding.health < 98
                    ? `${repairCost} Supplies to repair`
                    : 'Zero wear'}
                </p>
              </div>
            </div>

            {/* Educational Fact Note */}
            <div className="p-3 rounded-lg bg-sky-950/30 border border-sky-500/20 text-xs text-sky-300 font-sans flex items-start gap-2">
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Engineering Concept:</strong> {activeInspectBuilding.educationalFact}
              </span>
            </div>

            {/* Action Buttons: Upgrade & Repair */}
            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-800">
              <Button
                variant="secondary"
                size="md"
                disabled={!canAffordRepair}
                onClick={() => {
                  soundFx.playConstruct();
                  repairBuilding(activeInspectBuilding.id);
                }}
                icon={<Wrench className="w-4 h-4" />}
              >
                Repair to 100% ({repairCost} MAT)
              </Button>

              <Button
                variant={isMars ? 'mars' : 'lunar'}
                size="md"
                disabled={!canAffordUpgrade}
                onClick={() => {
                  soundFx.playConstruct();
                  upgradeBuilding(activeInspectBuilding.id);
                }}
                icon={<ArrowUpCircle className="w-4 h-4" />}
              >
                Upgrade to L{activeInspectBuilding.level + 1} ({currentUpgradeCost} MAT)
              </Button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};
