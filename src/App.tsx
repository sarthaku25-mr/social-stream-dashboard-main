import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { Sidebar } from '@/components/Header/Sidebar';
import { MobileNav } from '@/components/Header/MobileNav';
import { MobileHeader } from '@/components/Header/MobileHeader';
import { useTheme } from '@/hooks/useTheme';
import { notifications, messages } from '@/data/mockData';

import Home from '@/pages/Home';
import Profile from '@/pages/Profile';
import Notifications from '@/pages/Notifications';
import Messages from '@/pages/Messages';
import Search from '@/pages/Search';
import Bookmarks from '@/pages/Bookmarks';
import Settings from '@/pages/Settings';
import NotFound from '@/pages/NotFound';

const queryClient = new QueryClient();

function AppContent() {
  const { theme, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const unreadNotifications = notifications.filter(n => !n.read).length;
  const unreadMessages = messages.reduce((acc, m) => acc + m.unread, 0);

  return (
    <div className="min-h-screen bg-background relative">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Desktop Sidebar */}
      <Sidebar
        theme={theme}
        onToggleTheme={toggleTheme}
        unreadNotifications={unreadNotifications}
        unreadMessages={unreadMessages}
      />

      {/* Mobile Header */}
      <MobileHeader
        theme={theme}
        onToggleTheme={toggleTheme}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Content */}
      <main className="lg:ml-72 pt-16 lg:pt-0 pb-24 lg:pb-0 min-h-screen relative">
        <div className="max-w-4xl mx-auto p-4 lg:p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/search" element={<Search />} />
            <Route path="/bookmarks" element={<Bookmarks />} />
            <Route path="/settings" element={<Settings theme={theme} onToggleTheme={toggleTheme} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileNav
        unreadNotifications={unreadNotifications}
        unreadMessages={unreadMessages}
      />
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
