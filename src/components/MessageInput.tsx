import React, { useState, useRef, useEffect } from 'react';
import { Smile, Paperclip, Send, Mic, X } from 'lucide-react';
import { useTheme } from 'next-themes';
import * as Popover from '@radix-ui/react-popover';
import EmojiPicker, { Theme, EmojiClickData } from 'emoji-picker-react';

interface MessageInputProps {
  onSend: (text: string) => void;
  onAttach: () => void;
  onEmoji?: () => void;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSend, onAttach }) => {
  const [text, setText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { resolvedTheme } = useTheme();

  const onEmojiClick = (emojiData: EmojiClickData) => {
    const cursor = textareaRef.current?.selectionStart || text.length;
    const newText = text.slice(0, cursor) + emojiData.emoji + text.slice(cursor);
    setText(newText);
    
    // Restore cursor position and resize textarea
    if (textareaRef.current) {
      setTimeout(() => {
        const ta = textareaRef.current;
        if (ta) {
          ta.style.height = 'auto';
          ta.style.height = `${Math.min(ta.scrollHeight, 140)}px`;
          ta.focus();
          ta.setSelectionRange(cursor + emojiData.emoji.length, cursor + emojiData.emoji.length);
        }
      }, 10);
    }
  };

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => setRecordingTime(t => t + 1), 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setRecordingTime(0);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    // Auto-resize
    const ta = e.target;
    ta.style.height = 'auto';
    ta.style.height = `${Math.min(ta.scrollHeight, 140)}px`;
  };

  const formatRecordingTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className="px-4 py-3 border-t border-border shrink-0"
      style={{ background: 'hsl(var(--panel-bg))' }}
    >
      {isRecording ? (
        /* Recording state */
        <div className="flex items-center gap-3 h-11 px-4 rounded-full border border-border"
          style={{ background: 'hsl(var(--input-bg))' }}>
          <button
            onClick={() => setIsRecording(false)}
            className="text-destructive hover:opacity-70 transition-opacity"
          >
            <X size={20} />
          </button>
          <div className="flex items-center gap-2 flex-1">
            <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
            <span className="text-sm text-destructive font-medium">{formatRecordingTime(recordingTime)}</span>
            <div className="flex gap-0.5 items-center flex-1">
              {Array.from({ length: 30 }).map((_, i) => (
                <div key={i} className="w-0.5 bg-primary/50 rounded-full animate-pulse-slow"
                  style={{ height: `${8 + Math.random() * 16}px`, animationDelay: `${i * 0.05}s` }} />
              ))}
            </div>
          </div>
          <button
            onClick={() => {
              setIsRecording(false);
              onSend(`[Áudio ${formatRecordingTime(recordingTime)}]`);
            }}
            className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary-light transition-colors shrink-0"
          >
            <Send size={18} />
          </button>
        </div>
      ) : (
        /* Normal input */
        <div className="flex items-end gap-2">
          <Popover.Root open={showEmojiPicker} onOpenChange={setShowEmojiPicker}>
            <Popover.Trigger asChild>
              <button
                className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:bg-accent transition-colors shrink-0"
                title="Emoji"
              >
                <Smile size={22} />
              </button>
            </Popover.Trigger>
            <Popover.Content
              side="top"
              align="start"
              sideOffset={14}
              className="z-[100] shadow-xl overflow-hidden rounded-xl border border-border"
              style={{
                '--epr-bg-color': 'hsl(var(--panel-bg))',
                '--epr-category-label-bg-color': 'hsl(var(--panel-bg))',
                '--epr-picker-border-color': 'transparent',
                '--epr-hover-bg-color': 'hsl(var(--accent))',
                '--epr-focus-bg-color': 'hsl(var(--accent))',
                '--epr-search-input-bg-color': 'hsl(var(--input-bg))',
                '--epr-text-color': 'hsl(var(--foreground))',
                '--epr-search-border-color': 'hsl(var(--border))',
              } as React.CSSProperties}
            >
              <EmojiPicker 
                onEmojiClick={onEmojiClick}
                theme={resolvedTheme === 'dark' ? Theme.DARK : Theme.LIGHT}
                searchPlaceHolder="Buscar emoji..."
              />
            </Popover.Content>
          </Popover.Root>

          <button
            onClick={onAttach}
            className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:bg-accent transition-colors shrink-0"
            title="Anexar arquivo"
          >
            <Paperclip size={20} />
          </button>

          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={text}
              onChange={handleTextChange}
              onKeyDown={handleKeyDown}
              placeholder="Digite uma mensagem"
              rows={1}
              className="w-full resize-none rounded-2xl px-4 py-2.5 text-sm outline-none border border-border transition-all focus:ring-1 focus:ring-primary/50 focus:border-primary/40 leading-relaxed"
              style={{
                background: 'hsl(var(--input-bg))',
                color: 'hsl(var(--foreground))',
                maxHeight: '140px',
                overflow: 'hidden',
              }}
            />
          </div>

          <button
            onClick={text.trim() ? handleSend : () => setIsRecording(true)}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white bg-primary hover:bg-primary-light transition-all duration-150 shrink-0 shadow-sm active:scale-95"
            title={text.trim() ? 'Enviar mensagem' : 'Gravar áudio'}
          >
            {text.trim() ? <Send size={18} /> : <Mic size={18} />}
          </button>
        </div>
      )}
    </div>
  );
};

export default MessageInput;
