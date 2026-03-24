import React from 'react';
import {
  MessageCircle, Users, Bell, Settings, Archive,
  Radio, LogOut,
} from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import ThemeToggle from './ThemeToggle';

interface SidebarProps {
  onNewChat: () => void;
  onSettings: () => void;
}

const NAV_ITEMS = [
  { icon: MessageCircle, label: 'Conversas', id: 'chats' },
  { icon: Users, label: 'Comunidades', id: 'communities' },
  { icon: Radio, label: 'Canais', id: 'channels' },
  { icon: Archive, label: 'Arquivadas', id: 'archived' },
  { icon: Bell, label: 'Notificações', id: 'notifications' },
];

const Sidebar: React.FC<SidebarProps> = ({ onNewChat, onSettings }) => {
  const { user, logout } = useApp();
  const [active, setActive] = React.useState('chats');

  const initials = user.name
    .split(' ')
    .slice(0, 2)
    .map(n => n[0])
    .join('');

  return (
    <div className="w-16 flex flex-col items-center py-3 gap-1 border-r border-border bg-card shrink-0"
      style={{ background: 'hsl(var(--sidebar-header))' }}>
      {/* User avatar */}
      <div className="mb-2 mt-1">
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-semibold text-sm cursor-pointer hover:bg-white/30 transition-colors select-none">
          {initials}
        </div>
      </div>

      <div className="w-8 h-px bg-white/15 my-1" />

      {/* Nav icons */}
      <div className="flex flex-col gap-1 flex-1 w-full items-center">
        {NAV_ITEMS.map(({ icon: Icon, label, id }) => (
          <button
            key={id}
            onClick={() => { setActive(id); if (id === 'chats') onNewChat(); }}
            title={label}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-150 relative group ${
              active === id
                ? 'bg-white/25 text-white'
                : 'text-white/65 hover:bg-white/15 hover:text-white'
            }`}
          >
            <Icon size={20} />
            <span className="absolute left-full ml-2 px-2 py-1 bg-foreground text-background text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 shadow-lg">
              {label}
            </span>
          </button>
        ))}
      </div>

      <div className="w-8 h-px bg-white/15 mb-1" />

      {/* Bottom actions */}
      <ThemeToggle className="w-10 h-10 rounded-xl text-white/65 hover:text-white hover:bg-white/15" />

      <button
        onClick={onSettings}
        title="Configurações"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-white/65 hover:bg-white/15 hover:text-white transition-all duration-150"
      >
        <Settings size={20} />
      </button>

      <button
        onClick={logout}
        title="Sair"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-white/65 hover:bg-red-500/30 hover:text-red-300 transition-all duration-150 mb-1"
      >
        <LogOut size={18} />
      </button>
    </div>
  );
};

export default Sidebar;
