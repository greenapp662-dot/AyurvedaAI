import React from 'react';
import { Home, Calendar, User, Heart, MessageCircle, Library, Lightbulb } from 'lucide-react';

interface AppSidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'calendar', label: 'AI Calendar', icon: Calendar },
  { id: 'yoga', label: 'Yoga Studio', icon: Lightbulb },
  { id: 'library', label: 'Herbal Library', icon: Library },
  { id: 'chat', label: 'Chat Guru', icon: MessageCircle },
  { id: 'suggestions', label: 'Saved Suggestions', icon: Heart },
  { id: 'profile', label: 'Profile', icon: User },
];

export const AppSidebar: React.FC<AppSidebarProps> = ({ currentPage, onNavigate }) => {
  return (
    <div className="w-64 h-screen bg-white border-r border-[rgba(141,170,145,0.2)] flex flex-col shadow-sm">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-[rgba(141,170,145,0.2)]">
        <h1 className="text-2xl text-[#8DAA91]">🌿 AyurVeda Pro</h1>
        <p className="text-sm text-[#717182] mt-1">Vedic Wellness</p>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-[#8DAA91] text-white shadow-sm'
                      : 'text-[#3A3A3A] hover:bg-[#F5F5DC]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[rgba(141,170,145,0.2)]">
        <p className="text-xs text-[#717182] text-center">
          © 2026 AyurVeda Pro
          <br />
          Version 1.0
        </p>
      </div>
    </div>
  );
};
