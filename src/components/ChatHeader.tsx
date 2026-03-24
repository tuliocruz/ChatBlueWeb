import React from 'react';
import {
  Phone, Video, Search, MoreVertical,
  Bell, BellOff, Trash2, Archive, UserX, ChevronRight, X,
} from 'lucide-react';
import { Contact } from '@/types';
import { useApp } from '@/contexts/AppContext';

interface ChatHeaderProps {
  contact: Contact;
  onOpenProfile: () => void;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ contact, onOpenProfile }) => {
  const { conversations, activeConversationId } = useApp();
  const [showMenu, setShowMenu] = React.useState(false);
  const conv = conversations.find(c => c.id === activeConversationId);
  const isMuted = conv?.isMuted ?? false;

  const initials = contact.name.split(' ').slice(0, 2).map(n => n[0]).join('');

  const menuItems = [
    { icon: Search, label: 'Pesquisar na conversa' },
    { icon: isMuted ? Bell : BellOff, label: isMuted ? 'Ativar notificações' : 'Silenciar' },
    { icon: Archive, label: 'Arquivar conversa' },
    { icon: Trash2, label: 'Limpar mensagens', danger: true },
    { icon: UserX, label: 'Bloquear contato', danger: true },
  ];

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 border-b border-border shrink-0 z-10"
      style={{ background: 'hsl(var(--sidebar-header))' }}
    >
      {/* Contact info */}
      <button
        className="flex items-center gap-3 flex-1 min-w-0 text-left group"
        onClick={onOpenProfile}
      >
        <div className="relative shrink-0">
          <div className="w-10 h-10 rounded-full bg-white/25 flex items-center justify-center text-white font-semibold text-sm">
            {initials}
          </div>
          {contact.isOnline && (
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-online rounded-full border-2 border-transparent" />
          )}
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-sm text-white truncate group-hover:text-primary-glow transition-colors">
            {contact.name}
          </p>
          <p className="text-xs text-white/65">
            {contact.isOnline ? 'online' : contact.lastSeen ? `visto ${contact.lastSeen}` : ''}
          </p>
        </div>
      </button>

      {/* Action buttons */}
      <div className="flex items-center gap-1">
        {[
          { icon: Search, label: 'Pesquisar' },
          { icon: Phone, label: 'Chamada de voz' },
          { icon: Video, label: 'Videochamada' },
        ].map(({ icon: Icon, label }) => (
          <button
            key={label}
            title={label}
            className="w-9 h-9 rounded-full flex items-center justify-center text-white/70 hover:bg-white/15 hover:text-white transition-all duration-150"
          >
            <Icon size={18} />
          </button>
        ))}

        {/* More menu */}
        <div className="relative">
          <button
            title="Mais opções"
            onClick={() => setShowMenu(!showMenu)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-white/70 hover:bg-white/15 hover:text-white transition-all duration-150"
          >
            <MoreVertical size={18} />
          </button>

          {showMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)} />
              <div className="absolute right-0 top-10 w-52 bg-card rounded-xl shadow-dropdown border border-border z-50 py-1 animate-scale-in">
                {menuItems.map(({ icon: Icon, label, danger }) => (
                  <button
                    key={label}
                    onClick={() => setShowMenu(false)}
                    className={`flex items-center gap-3 w-full px-4 py-2.5 text-sm transition-colors hover:bg-accent/60 ${
                      danger ? 'text-destructive' : 'text-foreground'
                    }`}
                  >
                    <Icon size={16} />
                    {label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
