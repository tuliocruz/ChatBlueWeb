import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import Sidebar from './Sidebar';
import ChatList from './ChatList';
import ChatWindow from './ChatWindow';
import EmptyState from './EmptyState';
import AttachmentModal from './modals/AttachmentModal';
import ImagePreviewModal from './modals/ImagePreviewModal';
import DocumentSendModal from './modals/DocumentSendModal';
import SettingsModal from './modals/SettingsModal';
import NewChatModal from './modals/NewChatModal';
import ContactProfilePanel from './modals/ContactProfilePanel';

const AppLayout: React.FC = () => {
  const {
    conversations, activeConversationId,
    showSettings, setShowSettings,
    showNewChat, setShowNewChat,
    showContactProfile, setShowContactProfile,
    sendMessage,
  } = useApp();

  const [showAttachment, setShowAttachment] = useState(false);
  const [showImagePreview, setShowImagePreview] = useState(false);
  const [showDocSend, setShowDocSend] = useState(false);
  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list');

  const activeConversation = conversations.find(c => c.id === activeConversationId);

  const handleAttachSelect = (type: string) => {
    if (type === 'image' || type === 'video') setShowImagePreview(true);
    else if (type === 'document') setShowDocSend(true);
    else if (type === 'audio' && activeConversationId) {
      sendMessage(activeConversationId, 'Áudio 0:15', 'audio', { duration: '0:15' });
    }
  };

  const handleImageSend = (caption: string) => {
    if (activeConversationId) {
      sendMessage(activeConversationId, caption || 'Imagem', 'image', {
        mediaUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop',
        caption,
      });
    }
  };

  const handleDocSend = () => {
    if (activeConversationId) {
      sendMessage(activeConversationId, 'relatorio_q3_2024.pdf', 'document', {
        fileName: 'relatorio_q3_2024.pdf',
        fileSize: '2.4 MB',
        fileType: 'PDF',
      });
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Icon sidebar - hidden on mobile */}
      <div className="hidden md:flex">
        <Sidebar
          onNewChat={() => setShowNewChat(true)}
          onSettings={() => setShowSettings(true)}
        />
      </div>

      {/* Chat list panel */}
      <div className={`w-full md:w-80 lg:w-96 shrink-0 flex flex-col border-r border-border overflow-hidden ${
        mobileView === 'chat' && activeConversation ? 'hidden md:flex' : 'flex'
      }`}>
        <ChatList onNewChat={() => setShowNewChat(true)} />
      </div>

      {/* Main chat area */}
      <div className={`flex-1 flex overflow-hidden relative ${
        mobileView === 'list' && !activeConversation ? 'hidden md:flex' : 'flex'
      }`}>
        {activeConversation ? (
          <>
            <div className={`flex-1 flex flex-col overflow-hidden ${showContactProfile ? 'hidden lg:flex' : 'flex'}`}>
              <ChatWindow
                conversation={activeConversation}
                onOpenProfile={() => setShowContactProfile(!showContactProfile)}
                onAttach={() => setShowAttachment(!showAttachment)}
              />
              {/* Attachment modal - positioned relative to chat */}
              {showAttachment && (
                <div className="absolute bottom-16 left-4 z-40">
                  <AttachmentModal
                    open={showAttachment}
                    onClose={() => setShowAttachment(false)}
                    onSelect={handleAttachSelect}
                  />
                </div>
              )}
            </div>

            {/* Contact profile panel */}
            {showContactProfile && (
              <div className="w-80 shrink-0 hidden sm:block overflow-hidden">
                <ContactProfilePanel
                  open={showContactProfile}
                  onClose={() => setShowContactProfile(false)}
                  contact={activeConversation.contact}
                />
              </div>
            )}
          </>
        ) : (
          <EmptyState />
        )}
      </div>

      {/* Global modals */}
      <ImagePreviewModal
        open={showImagePreview}
        onClose={() => setShowImagePreview(false)}
        onSend={handleImageSend}
      />
      <DocumentSendModal
        open={showDocSend}
        onClose={() => setShowDocSend(false)}
        onSend={handleDocSend}
      />
      <SettingsModal
        open={showSettings}
        onClose={() => setShowSettings(false)}
      />
      <NewChatModal
        open={showNewChat}
        onClose={() => setShowNewChat(false)}
      />
    </div>
  );
};

export default AppLayout;
