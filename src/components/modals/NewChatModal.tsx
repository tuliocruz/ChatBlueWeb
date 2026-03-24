import React, { useState } from 'react';
import { X, Search, Users, UserPlus, Check } from 'lucide-react';
import { mockContacts } from '@/data/mockData';
import { Contact } from '@/types';
import { useApp } from '@/contexts/AppContext';
import { mockConversations } from '@/data/mockData';

interface NewChatModalProps {
  open: boolean;
  onClose: () => void;
}

const NewChatModal: React.FC<NewChatModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [isGroup, setIsGroup] = useState(false);
  const [selectedContacts, setSelectedContacts] = useState<Contact[]>([]);
  const [groupName, setGroupName] = useState('');
  const [step, setStep] = useState<'select' | 'name'>(isGroup ? 'select' : 'select');
  const { setActiveConversationId } = useApp();

  const filtered = mockContacts.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.phone.includes(query)
  );

  const handleSelectContact = (contact: Contact) => {
    if (isGroup) {
      setSelectedContacts(prev =>
        prev.find(c => c.id === contact.id)
          ? prev.filter(c => c.id !== contact.id)
          : [...prev, contact]
      );
    } else {
      // Find or create conversation
      const existing = mockConversations.find(c => c.contact.id === contact.id);
      if (existing) {
        setActiveConversationId(existing.id);
      }
      onClose();
    }
  };

  const isSelected = (id: string) => selectedContacts.some(c => c.id === id);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 animate-fade-in">
      <div className="w-full max-w-md mx-4 bg-card rounded-2xl shadow-modal border border-border overflow-hidden animate-scale-in" style={{ maxHeight: '85vh' }}>
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border"
          style={{ background: 'hsl(var(--sidebar-header))' }}>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors">
            <X size={20} />
          </button>
          <h2 className="font-semibold text-white flex-1">
            {isGroup
              ? step === 'name' ? 'Nome do grupo' : 'Novo grupo'
              : 'Nova conversa'}
          </h2>
          <button
            onClick={() => setIsGroup(!isGroup)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              isGroup ? 'bg-white/25 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
            }`}
          >
            <Users size={13} />
            Grupo
          </button>
        </div>

        {/* Selected contacts chips (for group) */}
        {isGroup && selectedContacts.length > 0 && (
          <div className="flex gap-2 px-4 py-3 flex-wrap border-b border-border bg-accent/20">
            {selectedContacts.map(c => (
              <div key={c.id} className="flex items-center gap-1.5 bg-primary/15 text-primary px-2 py-1 rounded-full text-xs">
                <span>{c.name.split(' ')[0]}</span>
                <button onClick={() => handleSelectContact(c)}>
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        {step === 'name' ? (
          /* Group name step */
          <div className="p-5 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center">
                <Users size={28} className="text-primary/60" />
              </div>
              <input
                type="text"
                value={groupName}
                onChange={e => setGroupName(e.target.value)}
                placeholder="Nome do grupo"
                className="flex-1 border-b-2 border-primary bg-transparent text-foreground text-sm outline-none py-2 placeholder:text-muted-foreground"
                autoFocus
              />
            </div>
            <p className="text-xs text-muted-foreground">
              {selectedContacts.length} participante{selectedContacts.length !== 1 ? 's' : ''} selecionado{selectedContacts.length !== 1 ? 's' : ''}
            </p>
            <button
              disabled={!groupName.trim()}
              onClick={() => { onClose(); setStep('select'); setGroupName(''); setSelectedContacts([]); }}
              className="w-full py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-light transition-colors disabled:opacity-50"
            >
              Criar grupo
            </button>
          </div>
        ) : (
          <>
            {/* Search */}
            <div className="p-3 border-b border-border">
              <div className="relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Pesquisar contato..."
                  className="w-full pl-9 pr-4 py-2 text-sm rounded-full border border-border outline-none focus:ring-1 focus:ring-primary/50"
                  style={{ background: 'hsl(var(--input-bg))', color: 'hsl(var(--foreground))' }}
                  autoFocus
                />
              </div>
            </div>

            {/* Contact list */}
            <div className="overflow-y-auto" style={{ maxHeight: '420px' }}>
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 gap-3">
                  <Search size={28} className="text-muted-foreground/40" />
                  <p className="text-sm text-muted-foreground">Nenhum contato encontrado</p>
                </div>
              ) : (
                filtered.map(contact => {
                  const initials = contact.name.split(' ').slice(0, 2).map(n => n[0]).join('');
                  const selected = isSelected(contact.id);
                  return (
                    <button
                      key={contact.id}
                      onClick={() => handleSelectContact(contact)}
                      className="flex items-center gap-3 w-full px-4 py-3 hover-item transition-colors text-left border-b border-separator"
                      style={{ borderColor: 'hsl(var(--separator))' }}
                    >
                      <div className="relative shrink-0">
                        <div className="w-11 h-11 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-sm">
                          {initials}
                        </div>
                        {contact.isOnline && (
                          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-online rounded-full border-2 border-card" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{contact.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{contact.about || contact.phone}</p>
                      </div>
                      {isGroup && (
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                          selected ? 'bg-primary border-primary' : 'border-muted-foreground/30'
                        }`}>
                          {selected && <Check size={12} className="text-white" />}
                        </div>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Create group next button */}
            {isGroup && selectedContacts.length > 0 && (
              <div className="p-4 border-t border-border">
                <button
                  onClick={() => setStep('name')}
                  className="w-full py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-light transition-colors flex items-center justify-center gap-2"
                >
                  <UserPlus size={16} />
                  Continuar ({selectedContacts.length})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default NewChatModal;
