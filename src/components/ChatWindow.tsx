import React, { useRef, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { Conversation } from '@/types';
import { formatFullDate } from '@/lib/formatTime';
import MessageBubble from './MessageBubble';
import ChatHeader from './ChatHeader';
import MessageInput from './MessageInput';
import { useApp } from '@/contexts/AppContext';

interface ChatWindowProps {
  conversation: Conversation;
  onOpenProfile: () => void;
  onAttach: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ conversation, onOpenProfile, onAttach }) => {
  const { sendMessage } = useApp();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation.messages.length]);

  const handleSend = (text: string) => {
    sendMessage(conversation.id, text);
  };

  // Group messages by date
  const messagesByDate: { date: string; messages: typeof conversation.messages }[] = [];
  conversation.messages.forEach(msg => {
    const dateStr = formatFullDate(msg.timestamp);
    const group = messagesByDate.find(g => g.date === dateStr);
    if (group) {
      group.messages.push(msg);
    } else {
      messagesByDate.push({ date: dateStr, messages: [msg] });
    }
  });

  return (
    <div className="flex flex-col h-full">
      <ChatHeader contact={conversation.contact} onOpenProfile={onOpenProfile} />

      {/* Messages area */}
      <div
        className="flex-1 overflow-y-auto px-6 py-4"
        style={{ background: 'hsl(var(--chat-bg))' }}
      >
        {/* Chat background pattern */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {conversation.messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <MessageCircle size={28} className="text-primary/50" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-foreground mb-1">Nenhuma mensagem ainda</p>
              <p className="text-xs text-muted-foreground">Diga olá para {conversation.contact.name}!</p>
            </div>
          </div>
        ) : (
          messagesByDate.map(({ date, messages }) => (
            <div key={date}>
              {/* Date separator */}
              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-border/60" />
                <span className="text-[11px] text-muted-foreground bg-background/60 backdrop-blur-sm px-3 py-1 rounded-full border border-border/40 font-medium">
                  {date}
                </span>
                <div className="flex-1 h-px bg-border/60" />
              </div>

              {messages.map((msg, idx) => {
                const prev = messages[idx - 1];
                const isSameAuthor = prev && prev.fromMe === msg.fromMe;
                return (
                  <div key={msg.id} className={isSameAuthor ? 'mt-0.5' : 'mt-2'}>
                    <MessageBubble message={msg} />
                  </div>
                );
              })}
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <MessageInput onSend={handleSend} onAttach={onAttach} />
    </div>
  );
};

export default ChatWindow;
