export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';
export type MessageType = 'text' | 'image' | 'document' | 'audio' | 'video' | 'sticker';

export interface Message {
  id: string;
  content: string;
  type: MessageType;
  timestamp: Date;
  fromMe: boolean;
  status: MessageStatus;
  mediaUrl?: string;
  fileName?: string;
  fileSize?: string;
  fileType?: string;
  duration?: string;
  caption?: string;
  replyTo?: string;
}

export interface Contact {
  id: string;
  name: string;
  avatar?: string;
  phone: string;
  about?: string;
  isOnline?: boolean;
  lastSeen?: string;
}

export interface Conversation {
  id: string;
  contact: Contact;
  messages: Message[];
  unreadCount: number;
  isPinned?: boolean;
  isMuted?: boolean;
  isArchived?: boolean;
  lastMessage?: Message;
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
  phone: string;
  about: string;
  isOnline: boolean;
}

export type ThemeMode = 'light' | 'dark';

export type SettingsSection =
  | 'profile'
  | 'account'
  | 'appearance'
  | 'notifications'
  | 'privacy'
  | 'chats'
  | 'shortcuts'
  | 'storage'
  | 'help';
