import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Menu, Bell, Search } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface LayoutProps {
  children?: React.ReactNode;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Layout = ({ children, currentPath, onNavigate }: LayoutProps) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  const getPageTitle = (path: string) => {
    switch(path) {
      case '/dashboard': return 'Dashboard';
      case '/leads': return 'Gestione Lead';
      case '/appointments': return 'Appuntamenti';
      case '/noshow': return 'Gestione No-Show';
      case '/settings': return 'Impostazioni';
      default: return 'LeadFlow';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar 
        currentPath={currentPath} 
        onNavigate={onNavigate} 
        isOpen={isSidebarOpen} 
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-slate-500 hover:text-slate-700"
            >
              <Menu className="h-6 w-6" />
            </button>
            <h1 className="text-xl font-semibold text-slate-800">{getPageTitle(currentPath)}</h1>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-slate-900">{user?.nome} {user?.cognome}</p>
                <p className="text-xs text-slate-500">{user?.nomeAttivita}</p>
              </div>
              <img 
                src={user?.avatar || "https://ui-avatars.com/api/?name=User"} 
                alt="Profile" 
                className="h-8 w-8 rounded-full bg-slate-200"
              />
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};