import React from 'react';
import { Search, Filter, PenSquare } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import ChatListItem from './ChatListItem';
import ChatListSkeleton from './ChatListSkeleton';

interface ChatListProps {
  onNewChat: () => void;
}

const FILTERS = [
  { id: 'all' as const, label: 'Todas' },
  { id: 'unread' as const, label: 'Não lidas' },
];

const ChatList: React.FC<ChatListProps> = ({ onNewChat }) => {
  const {
    conversations, searchQuery, setSearchQuery,
    activeConversationId, setActiveConversationId,
    activeFilter, setActiveFilter,
  } = useApp();

  const filtered = conversations.filter(c => {
    const matchSearch =
      !searchQuery ||
      c.contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.messages[c.messages.length - 1]?.content.toLowerCase().includes(searchQuery.toLowerCase());

    const matchFilter =
      activeFilter === 'all' ||
      (activeFilter === 'unread' && c.unreadCount > 0);

    return matchSearch && matchFilter && !c.isArchived;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    const aTime = a.messages[a.messages.length - 1]?.timestamp.getTime() ?? 0;
    const bTime = b.messages[b.messages.length - 1]?.timestamp.getTime() ?? 0;
    return bTime - aTime;
  });

  return (
    <div className="flex flex-col h-full" style={{ background: 'hsl(var(--sidebar-chat))' }}>
      {/* Header */}
      <div className="px-4 pt-4 pb-2" style={{ background: 'hsl(var(--sidebar-header))' }}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold" style={{ color: 'hsl(var(--sidebar-header-foreground))' }}>
            Conversas
          </h2>
          <button
            onClick={onNewChat}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
            style={{ color: 'hsl(var(--sidebar-header-foreground))' }}
            title="Nova conversa"
          >
            <PenSquare size={18} />
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            placeholder="Pesquisar ou começar nova conversa"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm rounded-full border border-border outline-none transition-all focus:ring-1 focus:ring-primary"
            style={{
              background: 'hsl(var(--input-bg))',
              color: 'hsl(var(--foreground))',
            }}
          />
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 pb-1">
          {FILTERS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveFilter(id)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-150 ${
                activeFilter === id
                  ? 'bg-primary text-white'
                  : 'bg-white/15 text-white/75 hover:bg-white/25'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {sorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 gap-3 p-6">
            {searchQuery ? (
              <>
                <Search size={32} className="text-muted-foreground/40" />
                <p className="text-sm text-muted-foreground text-center">
                  Nenhum resultado para <strong>"{searchQuery}"</strong>
                </p>
              </>
            ) : (
              <>
                <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center">
                  <PenSquare size={24} className="text-primary/60" />
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  Nenhuma conversa ainda.
                </p>
                <button onClick={onNewChat} className="text-xs text-primary hover:underline">
                  Iniciar nova conversa
                </button>
              </>
            )}
          </div>
        ) : (
          sorted.map(conversation => (
            <ChatListItem
              key={conversation.id}
              conversation={conversation}
              isActive={conversation.id === activeConversationId}
              onClick={() => setActiveConversationId(conversation.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ChatList;
