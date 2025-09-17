import React, { useState, createContext, useContext } from 'react';
import { Wrench, Calendar, Users, BarChart3, Settings, MessageCircle, Bell, User, LogOut, Menu, X } from 'lucide-react';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { UserDashboard } from './components/UserDashboard';
import { TechnicianDashboard } from './components/TechnicianDashboard';
import { AdminDashboard } from './components/AdminDashboard';

type UserRole = 'user' | 'technician' | 'admin' | null;

interface AuthContextType {
  currentView: string;
  setCurrentView: (view: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  user: any;
  setUser: (user: any) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [user, setUser] = useState(null);

  const authContextValue = {
    currentView,
    setCurrentView,
    userRole,
    setUserRole,
    user,
    setUser,
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage />;
      case 'login':
      case 'signup':
      case 'admin-login':
        return <AuthPage />;
      case 'user-dashboard':
        return <UserDashboard />;
      case 'technician-dashboard':
        return <TechnicianDashboard />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      <div className="min-h-screen bg-background">
        {currentView === 'landing' && <Header />}
        {renderCurrentView()}
      </div>
    </AuthContext.Provider>
  );
}