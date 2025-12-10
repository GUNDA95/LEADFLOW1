import React, { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { LeadsPage } from './pages/LeadsPage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { NoShowPage } from './pages/NoShowPage';
import { Layout } from './components/layout/Layout';

export const Router = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [currentPath, setCurrentPath] = useState('/dashboard');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const renderPage = () => {
    switch (currentPath) {
      case '/dashboard':
        return <DashboardPage />;
      case '/leads':
        return <LeadsPage />;
      case '/appointments':
        return <AppointmentsPage />;
      case '/noshow':
        return <NoShowPage />;
      case '/settings':
        return <div className="p-10 text-center text-slate-500">Impostazioni (Work in Progress)</div>;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <Layout currentPath={currentPath} onNavigate={setCurrentPath}>
      {renderPage()}
    </Layout>
  );
};