import React from 'react';
import { Button } from './ui/button';
import { Home, Calendar, Plus, Settings } from 'lucide-react';

export function BottomNavigation({ currentPage, onNavigate }) {
  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      page: 'home'
    },
    {
      id: 'history',
      label: 'History',
      icon: Calendar,
      page: 'history'
    },
    {
      id: 'check-in',
      label: 'Check-In',
      icon: Plus,
      page: 'check-in'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      page: 'settings'
    }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-100 safe-area-pb">
      <div className="mobile-container">
        <div className="flex justify-around items-center py-2">
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            const Icon = item.icon;
            
            return (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => onNavigate(item.page)}
                className={`flex flex-col items-center justify-center p-3 h-auto relative transition-all duration-300 ${
                  isActive ? 'text-gray-700' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {isActive && (
                  <div className="nav-active-indicator animate-bounce-in">
                    <Icon className="h-4 w-4 text-gray-700" />
                  </div>
                )}
                
                <Icon className={`h-5 w-5 mb-1 transition-all duration-300 ${
                  isActive ? 'opacity-0' : 'opacity-100'
                }`} />
                
                <span className={`text-xs font-medium transition-all duration-300 ${
                  isActive ? 'opacity-100 font-semibold' : 'opacity-70'
                }`}>
                  {item.label}
                </span>
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}