import React, { useState } from 'react';
import { AyurvedaProvider } from '@/context/AyurvedaContext';
import { AppSidebar } from '@/app/components/AppSidebar';
import { Dashboard } from '@/app/components/pages/Dashboard';
import { Profile } from '@/app/components/pages/Profile';
import { Suggestions } from '@/app/components/pages/Suggestions';
import { AICalendar } from '@/app/components/pages/AICalendar';
import { YogaStudio } from '@/app/components/pages/YogaStudio';
import { HerbalLibrary } from '@/app/components/pages/HerbalLibrary';
import { ChatGuru } from '@/app/components/pages/ChatGuru';
import { Toaster } from '@/app/components/ui/sonner';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'profile':
        return <Profile />;
      case 'suggestions':
        return <Suggestions />;
      case 'calendar':
        return <AICalendar />;
      case 'yoga':
        return <YogaStudio />;
      case 'library':
        return <HerbalLibrary />;
      case 'chat':
        return <ChatGuru />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <AyurvedaProvider>
      <div className="flex h-screen overflow-hidden bg-[#F5F5DC]">
        <AppSidebar currentPage={currentPage} onNavigate={setCurrentPage} />
        <main className="flex-1 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
      <Toaster position="top-right" />
    </AyurvedaProvider>
  );
};

export default App;
