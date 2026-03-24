import React, { createContext, useContext, useState } from 'react';
import { Conversation, Message } from '@/types';
import { mockConversations, mockUser } from '@/data/mockData';

interface AppContextValue {
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
  conversations: Conversation[];
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  sendMessage: (conversationId: string, content: string, type?: Message['type'], extra?: Partial<Message>) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  user: typeof mockUser;
  showSettings: boolean;
  setShowSettings: (v: boolean) => void;
  showNewChat: boolean;
  setShowNewChat: (v: boolean) => void;
  showContactProfile: boolean;
  setShowContactProfile: (v: boolean) => void;
  activeFilter: 'all' | 'unread' | 'groups';
  setActiveFilter: (f: 'all' | 'unread' | 'groups') => void;
}

const AppContext = createContext<AppContextValue>({} as AppContextValue);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [showNewChat, setShowNewChat] = useState(false);
  const [showContactProfile, setShowContactProfile] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'unread' | 'groups'>('all');

  const login = () => setIsLoggedIn(true);
  const logout = () => {
    setIsLoggedIn(false);
    setActiveConversationId(null);
  };

  const sendMessage = (
    conversationId: string,
    content: string,
    type: Message['type'] = 'text',
    extra?: Partial<Message>
  ) => {
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      content,
      type,
      timestamp: new Date(),
      fromMe: true,
      status: 'sending',
      ...extra,
    };

    setConversations(prev =>
      prev.map(conv => {
        if (conv.id !== conversationId) return conv;
        const updated = { ...conv, messages: [...conv.messages, newMsg], lastMessage: newMsg };
        return updated;
      })
    );

    // Simulate delivery
    setTimeout(() => {
      setConversations(prev =>
        prev.map(conv => {
          if (conv.id !== conversationId) return conv;
          return {
            ...conv,
            messages: conv.messages.map(m =>
              m.id === newMsg.id ? { ...m, status: 'delivered' } : m
            ),
          };
        })
      );
    }, 1200);

    // Simulate read
    setTimeout(() => {
      setConversations(prev =>
        prev.map(conv => {
          if (conv.id !== conversationId) return conv;
          return {
            ...conv,
            messages: conv.messages.map(m =>
              m.id === newMsg.id ? { ...m, status: 'read' } : m
            ),
          };
        })
      );
    }, 2500);
  };

  const handleSetActiveConversation = (id: string | null) => {
    setActiveConversationId(id);
    if (id) {
      setConversations(prev =>
        prev.map(conv =>
          conv.id === id ? { ...conv, unreadCount: 0 } : conv
        )
      );
    }
  };

  return (
    <AppContext.Provider value={{
      isLoggedIn, login, logout,
      conversations, activeConversationId,
      setActiveConversationId: handleSetActiveConversation,
      sendMessage, searchQuery, setSearchQuery,
      user: mockUser,
      showSettings, setShowSettings,
      showNewChat, setShowNewChat,
      showContactProfile, setShowContactProfile,
      activeFilter, setActiveFilter,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
