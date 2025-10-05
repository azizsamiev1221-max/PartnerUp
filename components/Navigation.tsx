
import React from 'react';
import { HomeIcon } from './icons/HomeIcon';
import { PlusIcon } from './icons/PlusIcon';
import { ChatIcon } from './icons/ChatIcon';
import { UserIcon } from './icons/UserIcon';
import type { View } from '../App';
import { CalendarIcon } from './icons/CalendarIcon';


interface NavigationProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  onOpenCreateModal: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setCurrentView, onOpenCreateModal }) => {
  const navItems = [
    { view: 'dashboard' as View, label: 'Дашборд', icon: HomeIcon },
    { view: 'my-events' as View, label: 'Мои события', icon: CalendarIcon },
    { view: 'chats' as View, label: 'Чаты', icon: ChatIcon },
    { view: 'profile' as View, label: 'Профиль', icon: UserIcon },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-gray-200 shadow-t-lg z-40">
      <div className="container mx-auto h-16 flex justify-around items-center">
        {navItems.slice(0, 2).map(({ view, label, icon: Icon }) => (
            <NavButton key={view} view={view} label={label} icon={Icon} currentView={currentView} setCurrentView={setCurrentView} />
        ))}
        
        <div className="relative">
            <button
                onClick={onOpenCreateModal}
                className="w-16 h-16 -mt-8 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary-hover transition-transform duration-200 hover:scale-110"
                aria-label="Создать событие"
            >
                <PlusIcon className="w-8 h-8"/>
            </button>
        </div>

        {navItems.slice(2, 4).map(({ view, label, icon: Icon }) => (
             <NavButton key={view} view={view} label={label} icon={Icon} currentView={currentView} setCurrentView={setCurrentView} />
        ))}
      </div>
    </nav>
  );
};

interface NavButtonProps {
    view: View;
    label: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    currentView: View;
    setCurrentView: (view: View) => void;
}

const NavButton: React.FC<NavButtonProps> = ({ view, label, icon: Icon, currentView, setCurrentView }) => {
    const isActive = currentView === view;
    return (
        <button
            onClick={() => setCurrentView(view)}
            className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${
                isActive ? 'text-primary' : 'text-subtle hover:text-text'
            }`}
            aria-current={isActive ? 'page' : undefined}
        >
            <Icon className="w-6 h-6 mb-1" />
            <span className="text-xs font-semibold">{label}</span>
        </button>
    );
}


export default Navigation;
