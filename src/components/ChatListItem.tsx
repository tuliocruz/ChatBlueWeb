import React from 'react';
import { Pin, Bell, BellOff, Check, CheckCheck, Image, FileText, Mic, Video } from 'lucide-react';
import { Conversation, Message } from '@/types';
import { formatTime } from '@/lib/formatTime';

interface ChatListItemProps {
  conversation: Conversation;
  isActive: boolean;
  onClick: () => void;
}

const MessageStatusIcon: React.FC<{ status: Message['status'] }> = ({ status }) => {
  if (status === 'sending') return <Check size={14} className="text-white/60" />;
  if (status === 'sent') return <Check size={14} className="text-white/80" />;
  if (status === 'delivered') return <CheckCheck size={14} className="text-white/80" />;
  if (status === 'read') return <CheckCheck size={14} className="text-blue-300" />;
  return null;
};

const getLastMessagePreview = (conv: Conversation): { icon?: React.ReactNode; text: string } => {
  const last = conv.messages[conv.messages.length - 1];
  if (!last) return { text: '' };
  switch (last.type) {
    case 'image': return { icon: <Image size={12} />, text: last.caption || 'Imagem' };
    case 'document': return { icon: <FileText size={12} />, text: last.fileName || 'Documento' };
    case 'audio': return { icon: <Mic size={12} />, text: `Áudio ${last.duration || ''}` };
    case 'video': return { icon: <Video size={12} />, text: 'Vídeo' };
    default: return { text: last.content };
  }
};

const ChatListItem: React.FC<ChatListItemProps> = ({ conversation, isActive, onClick }) => {
  const { contact, unreadCount, isPinned, isMuted } = conversation;
  const last = conversation.messages[conversation.messages.length - 1];
  const preview = getLastMessagePreview(conversation);

  const initials = contact.name
    .split(' ')
    .slice(0, 2)
    .map(n => n[0])
    .join('');

  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-all duration-100 border-b border-separator relative select-none ${
        isActive ? 'active-item' : 'hover-item'
      }`}
      style={{ borderColor: 'hsl(var(--separator))' }}
    >
      {/* Avatar */}
      <div className="relative shrink-0">
        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-sm">
          {initials}
        </div>
        {contact.isOnline && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-online rounded-full border-2 border-card" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-1 mb-0.5">
          <div className="flex items-center gap-1.5 min-w-0">
            {isPinned && <Pin size={11} className="text-muted-foreground shrink-0" />}
            <span className="font-medium text-sm text-foreground truncate">{contact.name}</span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {last?.fromMe && <MessageStatusIcon status={last.status} />}
            <span className="text-timestamp text-xs whitespace-nowrap">
              {last ? formatTime(last.timestamp) : ''}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center gap-1 min-w-0 text-muted-foreground">
            {preview.icon && <span className="shrink-0">{preview.icon}</span>}
            <p className="text-xs truncate">{preview.text}</p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {isMuted && <BellOff size={11} className="text-muted-foreground" />}
            {unreadCount > 0 && (
              <span className="min-w-[18px] h-[18px] rounded-full bg-unread text-white text-[10px] font-semibold flex items-center justify-center px-1">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatListItem;
