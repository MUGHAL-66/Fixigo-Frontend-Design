import React, { useState } from 'react';
import { Bell, LogOut, Menu, X, User, Home, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { useAuth } from '../App';

interface DashboardLayoutProps {
  children: React.ReactNode;
  sidebarItems: Array<{
    icon: React.ComponentType<any>;
    label: string;
    value: string;
    badge?: string;
  }>;
  activeTab: string;
  onTabChange: (tab: string) => void;
  title: string;
}

export function DashboardLayout({
  children,
  sidebarItems,
  activeTab,
  onTabChange,
  title,
}: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user, setCurrentView, setUserRole, setUser } = useAuth();

  const handleLogout = () => {
    setUserRole(null);
    setUser(null);
    setCurrentView('landing');
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pattern-dots opacity-30"></div>
      <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"></div>
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 luxury-card luxury-shadow backdrop-blur-xl transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:transform-none ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between h-20 px-6 border-b border-glass-border/30">
          <div className="flex items-center space-x-3">
            <div className="relative p-3 luxury-gradient rounded-2xl glow-primary">
              <div className="h-6 w-6 bg-white rounded-lg"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold gradient-text">Fixigo</span>
              <span className="text-xs text-muted-foreground">Elite Dashboard</span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="mt-8 px-4 pb-6 h-full overflow-y-auto">
          {/* Back to Home Button */}
          <div className="mb-6">
            <Button
              variant="ghost"
              onClick={() => setCurrentView('landing')}
              className="w-full justify-start px-4 py-3 h-12 luxury-border hover:bg-primary-light/10 hover:border-primary/30 transition-all duration-300 group"
            >
              <ArrowLeft className="h-5 w-5 mr-3 text-primary group-hover:text-primary-dark transition-colors" />
              <span className="font-medium">Back to Home</span>
            </Button>
          </div>

          <div className="space-y-2">
            {sidebarItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  onTabChange(item.value);
                  setIsSidebarOpen(false); // Close mobile sidebar on item click
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group hover-lift ${
                  activeTab === item.value
                    ? 'luxury-gradient text-white shadow-lg glow-primary'
                    : 'text-foreground hover:bg-primary-light/10 hover:text-primary'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <item.icon className={`h-5 w-5 transition-colors ${
                    activeTab === item.value ? 'text-white' : 'text-muted-foreground group-hover:text-primary'
                  }`} />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.badge && (
                  <Badge variant={activeTab === item.value ? "secondary" : "outline"} className="ml-auto">
                    {item.badge}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="luxury-card border-b border-glass-border/30 flex-shrink-0 relative z-10">
          <div className="flex items-center justify-between h-20 px-6 lg:px-8">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden luxury-border hover:bg-primary-light/10"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div className="flex flex-col">
                <h1 className="text-3xl font-bold gradient-text">{title}</h1>
                <p className="text-sm text-muted-foreground">Welcome back, {user?.firstName || 'Elite Member'}</p>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              {/* Notifications */}
              <Button variant="ghost" size="sm" className="relative luxury-border hover:bg-primary-light/10 p-3 rounded-xl">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <Badge className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center bg-gradient-to-r from-red-500 to-pink-500 text-white glow-accent">
                  3
                </Badge>
              </Button>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-3 luxury-border hover:bg-primary-light/10 p-3 rounded-xl transition-all duration-300">
                    <Avatar className="h-10 w-10 luxury-shadow">
                      <AvatarFallback className="luxury-gradient text-white font-bold">
                        {getInitials(user?.firstName, user?.lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden sm:block text-left">
                      <p className="font-semibold text-foreground">
                        {user?.firstName} {user?.lastName}
                      </p>
                      <p className="text-sm text-muted-foreground capitalize">{user?.role} Member</p>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64 luxury-card luxury-shadow border-glass-border/30">
                  <DropdownMenuItem onClick={() => onTabChange('profile')} className="hover:bg-primary-light/10 transition-colors">
                    <User className="mr-3 h-5 w-5 text-primary" />
                    <span className="font-medium">Profile Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="border-glass-border/30" />
                  <DropdownMenuItem onClick={handleLogout} className="hover:bg-destructive-light/10 transition-colors text-destructive">
                    <LogOut className="mr-3 h-5 w-5" />
                    <span className="font-medium">Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 lg:p-10 overflow-y-auto relative z-10">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}