import React, { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HomePage } from '../pages/Home/HomePage';
import { DestinationPage } from '../pages/Destinations/DestinationPage';
import { CampaignPage } from '../pages/Campaign/CampaignPage';
import { GameplayPage } from '../pages/Gameplay/GameplayPage';
import { ChallengesPage } from '../pages/Challenges/ChallengesPage';
import { SciencePage } from '../pages/Science/SciencePage';
import { AchievementsPage } from '../pages/Achievements/AchievementsPage';
import { SettingsPage } from '../pages/Settings/SettingsPage';
import { MissionReportPage } from '../pages/Report/MissionReportPage';

export const App: React.FC = () => {
  const { currentView, loadInitialData } = useGameStore();

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'landing':
        return <HomePage />;
      case 'destinations':
        return <DestinationPage />;
      case 'campaign':
        return <CampaignPage />;
      case 'gameplay':
        return <GameplayPage />;
      case 'challenges':
        return <ChallengesPage />;
      case 'science':
        return <SciencePage />;
      case 'achievements':
        return <AchievementsPage />;
      case 'settings':
        return <SettingsPage />;
      case 'report':
        return <MissionReportPage />;
      default:
        return <HomePage />;
    }
  };

  const showFooter = currentView !== 'gameplay';

  return (
    <div className="min-h-screen bg-space-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-slate-950">
      <Navbar />
      <div className="flex-1 flex flex-col">{renderCurrentView()}</div>
      {showFooter && <Footer />}
    </div>
  );
};

