import {
  GameResources,
  BuildingState,
  GameEvent,
  DailyDecision,
  CrewMember,
  ResearchTopic,
  MissionObjective,
  DestinationId,
  GameMode,
  Difficulty,
  MissionSummary,
  Achievement,
  GameSettings,
} from '../types/game';

const SAVE_KEY = 'outpost_odyssey_save_v1';
const SETTINGS_KEY = 'outpost_odyssey_settings_v1';
const CAMPAIGN_KEY = 'outpost_odyssey_campaign_v1';
const ACHIEVEMENTS_KEY = 'outpost_odyssey_achievements_v1';
const HISTORY_KEY = 'outpost_odyssey_history_v1';

export interface ActiveMissionSaveState {
  version: number;
  savedAt: string;
  missionId: string;
  missionTitle: string;
  destination: DestinationId;
  mode: GameMode;
  difficulty: Difficulty;
  currentDay: number;
  targetDays: number;
  resources: GameResources;
  buildings: BuildingState[];
  crew: CrewMember[];
  activeEvents: GameEvent[];
  activeDecision: DailyDecision | null;
  objectives: MissionObjective[];
  unlockedResearch: ResearchTopic[];
  dailyLogs: Array<{ day: number; message: string; type: 'info' | 'warning' | 'alert' | 'success' }>;
}

export interface CampaignSaveState {
  unlockedMissionIndex: number;
  completedMissionIds: string[];
  missionStars: Record<string, number>;
  totalScoreEarned: number;
}

export const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  musicEnabled: true,
  soundVolume: 0.6,
  musicVolume: 0.5,
  reducedMotion: false,
  autoSave: true,
  difficulty: 'normal',
  highContrast: false,
};

export const StorageService = {
  // Active Mission
  saveActiveMission(state: ActiveMissionSaveState): boolean {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      console.warn('Failed to save active mission to localStorage', e);
      return false;
    }
  },

  loadActiveMission(): ActiveMissionSaveState | null {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version && parsed.resources && parsed.buildings && parsed.currentDay) {
        return parsed as ActiveMissionSaveState;
      }
      return null;
    } catch (e) {
      console.warn('Corrupted active mission save detected, ignoring:', e);
      return null;
    }
  },

  clearActiveMission(): void {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch {
      // Ignore
    }
  },

  hasSavedMission(): boolean {
    return this.loadActiveMission() !== null;
  },

  // Campaign Progress
  saveCampaignProgress(progress: CampaignSaveState): void {
    try {
      localStorage.setItem(CAMPAIGN_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn('Failed to save campaign progress', e);
    }
  },

  loadCampaignProgress(): CampaignSaveState {
    try {
      const raw = localStorage.getItem(CAMPAIGN_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.unlockedMissionIndex === 'number') {
          return parsed;
        }
      }
    } catch {
      // Ignore
    }
    return {
      unlockedMissionIndex: 1,
      completedMissionIds: [],
      missionStars: {},
      totalScoreEarned: 0,
    };
  },

  // Achievements
  saveAchievements(achievements: Achievement[]): void {
    try {
      localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
    } catch (e) {
      console.warn('Failed to save achievements', e);
    }
  },

  loadAchievements(defaultAchievements: Achievement[]): Achievement[] {
    try {
      const raw = localStorage.getItem(ACHIEVEMENTS_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Achievement[];
        return defaultAchievements.map((def) => {
          const match = saved.find((s) => s.id === def.id);
          return match ? { ...def, unlocked: match.unlocked, unlockedAt: match.unlockedAt } : def;
        });
      }
    } catch {
      // Ignore
    }
    return defaultAchievements;
  },

  // Mission History
  saveMissionHistory(summary: MissionSummary): void {
    try {
      const existing = this.loadMissionHistory();
      const updated = [summary, ...existing].slice(0, 20); // Keep last 20 missions
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to save mission history', e);
    }
  },

  loadMissionHistory(): MissionSummary[] {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch {
      // Ignore
    }
    return [];
  },

  // Settings
  saveSettings(settings: GameSettings): void {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      console.warn('Failed to save settings', e);
    }
  },

  loadSettings(): GameSettings {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
      }
    } catch {
      // Ignore
    }
    return DEFAULT_SETTINGS;
  },

  // Full Reset
  resetAllProgress(): void {
    try {
      localStorage.removeItem(SAVE_KEY);
      localStorage.removeItem(CAMPAIGN_KEY);
      localStorage.removeItem(ACHIEVEMENTS_KEY);
      localStorage.removeItem(HISTORY_KEY);
      localStorage.removeItem(SETTINGS_KEY);
    } catch (e) {
      console.error('Failed to reset localStorage data', e);
    }
  },
};

