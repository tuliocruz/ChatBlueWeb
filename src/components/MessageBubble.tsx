import React from 'react';
import { Check, CheckCheck, FileText, Image as ImageIcon, Mic, Download } from 'lucide-react';
import { Message } from '@/types';
import { formatTime } from '@/lib/formatTime';

interface MessageBubbleProps {
  message: Message;
  showTime?: boolean;
}

const StatusIcon: React.FC<{ status: Message['status']; className?: string }> = ({ status, className = '' }) => {
  if (status === 'sending') return <Check size={12} className={`${className} opacity-60`} />;
  if (status === 'sent') return <Check size={12} className={className} />;
  if (status === 'delivered') return <CheckCheck size={12} className={className} />;
  if (status === 'read') return <CheckCheck size={12} className="text-blue-300" />;
  return null;
};

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const { fromMe, type, content, status, timestamp, mediaUrl, fileName, fileSize, fileType, caption, duration } = message;

  const bubbleClass = fromMe
    ? 'bubble-sent rounded-bubble rounded-br-sm ml-auto'
    : 'bubble-received rounded-bubble rounded-bl-sm mr-auto shadow-bubble';

  const renderContent = () => {
    switch (type) {
      case 'image':
        return (
          <div className="overflow-hidden rounded-lg">
            {mediaUrl && (
              <img
                src={mediaUrl}
                alt="Imagem"
                className="max-w-[260px] max-h-[200px] w-full object-cover rounded-lg"
                loading="lazy"
              />
            )}
            {caption && (
              <p className="text-sm mt-1.5 px-1 pb-1">{caption}</p>
            )}
          </div>
        );

      case 'document':
        return (
          <div className="flex items-center gap-3 p-1">
            <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
              <FileText size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium truncate">{fileName || 'Documento'}</p>
              <p className="text-xs opacity-70">{fileSize || ''} {fileType ? `· ${fileType}` : ''}</p>
            </div>
            <button className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors">
              <Download size={14} />
            </button>
          </div>
        );

      case 'audio':
        return (
          <div className="flex items-center gap-3 py-1">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <Mic size={16} />
            </div>
            <div className="flex-1">
              <div className="flex gap-0.5 items-center h-6">
                {Array.from({ length: 28 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-0.5 bg-current rounded-full opacity-60"
                    style={{ height: `${Math.max(20, Math.random() * 80)}%` }}
                  />
                ))}
              </div>
            </div>
            <span className="text-xs opacity-70 ml-1">{duration || '0:30'}</span>
          </div>
        );

      default:
        return <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{content}</p>;
    }
  };

  return (
    <div className={`flex ${fromMe ? 'justify-end' : 'justify-start'} mb-1`}>
      <div
        className={`${bubbleClass} max-w-[75%] px-3 py-2 animate-fade-in`}
        style={{ minWidth: '80px' }}
      >
        {renderContent()}

        {/* Timestamp + Status */}
        <div className={`flex items-center gap-1 mt-1 ${fromMe ? 'justify-end' : 'justify-start'}`}>
          <span className="text-[10px] opacity-60">
            {formatTime(timestamp)}
          </span>
          {fromMe && (
            <StatusIcon status={status} className="opacity-80" />
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
