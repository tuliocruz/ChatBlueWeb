import React, { useState } from 'react';
import {
  X, Phone, Video, BellOff, Bell, Trash2, UserX,
  Image, FileText, Link, ChevronRight,
} from 'lucide-react';
import { Contact } from '@/types';

interface ContactProfilePanelProps {
  open: boolean;
  onClose: () => void;
  contact: Contact;
}

const MEDIA_IMAGES = [
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&h=120&fit=crop',
];

const ContactProfilePanel: React.FC<ContactProfilePanelProps> = ({ open, onClose, contact }) => {
  const [muted, setMuted] = useState(false);
  const [activeTab, setActiveTab] = useState<'media' | 'docs' | 'links'>('media');
  const initials = contact.name.split(' ').slice(0, 2).map(n => n[0]).join('');

  if (!open) return null;

  return (
    <div
      className="h-full flex flex-col border-l border-border animate-slide-right overflow-y-auto"
      style={{ background: 'hsl(var(--panel-bg))' }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-border shrink-0"
        style={{ background: 'hsl(var(--sidebar-header))' }}>
        <button onClick={onClose} className="text-white/70 hover:text-white transition-colors">
          <X size={20} />
        </button>
        <h3 className="font-semibold text-white text-sm">Informações do contato</h3>
      </div>

      {/* Avatar + basic info */}
      <div className="flex flex-col items-center py-8 px-5 border-b border-border" style={{ background: 'hsl(var(--sidebar-header))' }}>
        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-full bg-white/25 flex items-center justify-center text-white text-2xl font-semibold">
            {initials}
          </div>
          {contact.isOnline && (
            <div className="absolute bottom-1 right-1 w-4 h-4 bg-online rounded-full border-2 border-white" />
          )}
        </div>
        <h2 className="text-lg font-semibold text-white">{contact.name}</h2>
        <p className="text-sm text-white/65 mt-0.5">{contact.phone}</p>
        <p className="text-xs text-white/50 mt-1">
          {contact.isOnline ? 'online' : `Visto ${contact.lastSeen}`}
        </p>

        {/* Quick actions */}
        <div className="flex gap-6 mt-6">
          {[
            { icon: Phone, label: 'Ligar' },
            { icon: Video, label: 'Vídeo' },
            { icon: muted ? Bell : BellOff, label: muted ? 'Ativar' : 'Silenciar', action: () => setMuted(!muted) },
          ].map(({ icon: Icon, label, action }) => (
            <button
              key={label}
              onClick={action}
              className="flex flex-col items-center gap-1.5 group"
            >
              <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center text-white group-hover:bg-white/25 transition-colors">
                <Icon size={18} />
              </div>
              <span className="text-xs text-white/60">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* About */}
      <div className="px-5 py-4 border-b border-border">
        <p className="text-xs text-primary font-medium mb-1 uppercase tracking-wider">Sobre</p>
        <p className="text-sm text-muted-foreground">{contact.about || 'Nenhuma descrição'}</p>
      </div>

      {/* Media tabs */}
      <div className="px-5 pt-4">
        <div className="flex gap-1 mb-4">
          {[
            { id: 'media' as const, icon: Image, label: 'Mídia' },
            { id: 'docs' as const, icon: FileText, label: 'Docs' },
            { id: 'links' as const, icon: Link, label: 'Links' },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === id
                  ? 'bg-primary/15 text-primary'
                  : 'text-muted-foreground hover:bg-accent/60'
              }`}
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </div>

        {activeTab === 'media' && (
          <div className="grid grid-cols-3 gap-1 rounded-xl overflow-hidden">
            {MEDIA_IMAGES.map((src, i) => (
              <div key={i} className="aspect-square bg-muted overflow-hidden cursor-pointer hover:opacity-90 transition-opacity">
                <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'docs' && (
          <div className="space-y-2">
            {['relatorio_q3.pdf', 'apresentacao.pptx', 'orcamento.xlsx'].map(doc => (
              <div key={doc} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border hover:bg-accent/40 transition-colors cursor-pointer">
                <FileText size={18} className="text-primary shrink-0" />
                <span className="text-sm text-foreground truncate">{doc}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'links' && (
          <div className="space-y-2">
            {['https://github.com', 'https://docs.lovable.dev', 'https://react.dev'].map(link => (
              <div key={link} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border hover:bg-accent/40 transition-colors cursor-pointer">
                <Link size={18} className="text-primary shrink-0" />
                <span className="text-sm text-primary truncate">{link}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Danger actions */}
      <div className="px-5 py-5 mt-auto space-y-1">
        {[
          { icon: BellOff, label: muted ? 'Ativar notificações' : 'Silenciar notificações', action: () => setMuted(!muted) },
          { icon: Trash2, label: 'Limpar conversa', danger: true },
          { icon: UserX, label: 'Bloquear contato', danger: true },
        ].map(({ icon: Icon, label, danger, action }) => (
          <button
            key={label}
            onClick={action}
            className={`flex items-center gap-3 w-full p-3 rounded-xl transition-colors ${
              danger
                ? 'text-destructive hover:bg-destructive/10'
                : 'text-foreground hover:bg-accent/60'
            }`}
          >
            <Icon size={17} />
            <span className="text-sm">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ContactProfilePanel;
