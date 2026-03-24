import React, { useState } from 'react';
import {
  X, User, Shield, Palette, Bell, Lock,
  MessageSquare, Keyboard, HardDrive, HelpCircle,
  ChevronRight, Moon, Sun, Edit2, Camera, Check,
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useApp } from '@/contexts/AppContext';
import { SettingsSection } from '@/types';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

const SECTIONS: { id: SettingsSection; icon: React.FC<any>; label: string }[] = [
  { id: 'profile', icon: User, label: 'Perfil' },
  { id: 'account', icon: Shield, label: 'Conta' },
  { id: 'appearance', icon: Palette, label: 'Aparência' },
  { id: 'notifications', icon: Bell, label: 'Notificações' },
  { id: 'privacy', icon: Lock, label: 'Privacidade' },
  { id: 'chats', icon: MessageSquare, label: 'Conversas' },
  { id: 'shortcuts', icon: Keyboard, label: 'Atalhos' },
  { id: 'storage', icon: HardDrive, label: 'Armazenamento' },
  { id: 'help', icon: HelpCircle, label: 'Ajuda' },
];

const Switch: React.FC<{ checked: boolean; onChange: () => void }> = ({ checked, onChange }) => (
  <button
    onClick={onChange}
    className={`w-11 h-6 rounded-full transition-colors duration-200 relative shrink-0 ${checked ? 'bg-primary' : 'bg-muted'}`}
  >
    <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-200 ${checked ? 'left-5' : 'left-0.5'}`} />
  </button>
);

const ProfileSection: React.FC = () => {
  const { user } = useApp();
  const [name, setName] = useState(user.name);
  const [about, setAbout] = useState(user.about);
  const [editName, setEditName] = useState(false);
  const [editAbout, setEditAbout] = useState(false);

  const initials = name.split(' ').slice(0, 2).map(n => n[0]).join('');

  return (
    <div className="space-y-6">
      {/* Avatar */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary text-2xl font-semibold">
            {initials}
          </div>
          <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-light transition-colors shadow">
            <Camera size={14} />
          </button>
        </div>
      </div>

      {/* Name */}
      <div className="space-y-1">
        <label className="text-xs font-medium text-primary uppercase tracking-wider">Seu nome</label>
        <div className="flex items-center gap-2 p-3 rounded-xl border border-border bg-muted/30">
          {editName ? (
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              className="flex-1 bg-transparent text-sm text-foreground outline-none"
              autoFocus
            />
          ) : (
            <span className="flex-1 text-sm text-foreground">{name}</span>
          )}
          <button
            onClick={() => setEditName(!editName)}
            className="text-primary hover:opacity-70 transition-opacity"
          >
            {editName ? <Check size={16} /> : <Edit2 size={15} />}
          </button>
        </div>
      </div>

      {/* About */}
      <div className="space-y-1">
        <label className="text-xs font-medium text-primary uppercase tracking-wider">Sobre</label>
        <div className="flex items-center gap-2 p-3 rounded-xl border border-border bg-muted/30">
          {editAbout ? (
            <input
              value={about}
              onChange={e => setAbout(e.target.value)}
              className="flex-1 bg-transparent text-sm text-foreground outline-none"
              autoFocus
            />
          ) : (
            <span className="flex-1 text-sm text-foreground">{about}</span>
          )}
          <button
            onClick={() => setEditAbout(!editAbout)}
            className="text-primary hover:opacity-70 transition-opacity"
          >
            {editAbout ? <Check size={16} /> : <Edit2 size={15} />}
          </button>
        </div>
      </div>

      {/* Phone */}
      <div className="space-y-1">
        <label className="text-xs font-medium text-primary uppercase tracking-wider">Telefone</label>
        <div className="p-3 rounded-xl border border-border bg-muted/30">
          <span className="text-sm text-foreground">{user.phone}</span>
        </div>
      </div>
    </div>
  );
};

const AppearanceSection: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [fontSize, setFontSize] = useState('medium');

  return (
    <div className="space-y-6">
      {/* Theme */}
      <div>
        <label className="text-xs font-medium text-primary uppercase tracking-wider block mb-3">Tema</label>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'light', icon: Sun, label: 'Claro' },
            { id: 'dark', icon: Moon, label: 'Escuro' },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setTheme(id as any)}
              className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                theme === id
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/40 bg-muted/20'
              }`}
            >
              <Icon size={20} className={theme === id ? 'text-primary' : 'text-muted-foreground'} />
              <span className={`text-sm font-medium ${theme === id ? 'text-primary' : 'text-foreground'}`}>
                {label}
              </span>
              {theme === id && <Check size={16} className="text-primary ml-auto" />}
            </button>
          ))}
        </div>
      </div>

      {/* Font size */}
      <div>
        <label className="text-xs font-medium text-primary uppercase tracking-wider block mb-3">
          Tamanho da fonte
        </label>
        <div className="flex gap-2">
          {['small', 'medium', 'large'].map(size => (
            <button
              key={size}
              onClick={() => setFontSize(size)}
              className={`flex-1 py-2 rounded-lg border text-xs font-medium transition-all ${
                fontSize === size
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border text-muted-foreground hover:border-primary/40'
              }`}
            >
              {size === 'small' ? 'Pequeno' : size === 'medium' ? 'Médio' : 'Grande'}
            </button>
          ))}
        </div>
      </div>

      {/* Preview */}
      <div>
        <label className="text-xs font-medium text-primary uppercase tracking-wider block mb-3">
          Pré-visualização
        </label>
        <div className="rounded-xl p-4 border border-border" style={{ background: 'hsl(var(--chat-bg))' }}>
          <div className="flex justify-start mb-2">
            <div className="bubble-received rounded-bubble rounded-bl-sm px-3 py-2 max-w-[200px]">
              <p className="text-sm">Olá! Como você está? 😊</p>
              <p className="text-[10px] opacity-60 text-right">09:41</p>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="bubble-sent rounded-bubble rounded-br-sm px-3 py-2 max-w-[200px]">
              <p className="text-sm">Tudo ótimo, obrigado!</p>
              <p className="text-[10px] opacity-60 text-right">09:42 ✓✓</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const NotificationsSection: React.FC = () => {
  const [settings, setSettings] = useState({
    messageNotifications: true,
    soundAlerts: true,
    desktopAlerts: true,
    showPreview: true,
    groupNotifications: true,
    reactionNotifications: false,
  });

  const toggle = (key: keyof typeof settings) =>
    setSettings(s => ({ ...s, [key]: !s[key] }));

  const items = [
    { key: 'messageNotifications' as const, label: 'Notificações de mensagens', desc: 'Receber alertas de novas mensagens' },
    { key: 'soundAlerts' as const, label: 'Alertas sonoros', desc: 'Som ao receber mensagens' },
    { key: 'desktopAlerts' as const, label: 'Notificações no desktop', desc: 'Pop-ups do sistema operacional' },
    { key: 'showPreview' as const, label: 'Mostrar pré-visualização', desc: 'Exibir trecho da mensagem' },
    { key: 'groupNotifications' as const, label: 'Notificações de grupos', desc: 'Alertas de mensagens em grupos' },
    { key: 'reactionNotifications' as const, label: 'Reações', desc: 'Notificações quando reagem às suas mensagens' },
  ];

  return (
    <div className="space-y-2">
      {items.map(({ key, label, desc }) => (
        <div key={key} className="flex items-center justify-between p-4 rounded-xl hover:bg-accent/40 transition-colors">
          <div>
            <p className="text-sm font-medium text-foreground">{label}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
          </div>
          <Switch checked={settings[key]} onChange={() => toggle(key)} />
        </div>
      ))}
    </div>
  );
};

const PrivacySection: React.FC = () => (
  <div className="space-y-2">
    {[
      { label: 'Confirmação de leitura', desc: 'Exibir duplo check azul', checked: true },
      { label: 'Recibos de leitura', desc: 'Informar quando leu mensagens', checked: true },
      { label: 'Última vez online', desc: 'Mostrar quando esteve online', checked: false },
      { label: 'Foto de perfil', desc: 'Visível para contatos', checked: true },
      { label: 'Status', desc: 'Visível para todos os contatos', checked: true },
    ].map(({ label, desc, checked: initial }) => {
      const [checked, setChecked] = useState(initial);
      return (
        <div key={label} className="flex items-center justify-between p-4 rounded-xl hover:bg-accent/40 transition-colors">
          <div>
            <p className="text-sm font-medium text-foreground">{label}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
          </div>
          <Switch checked={checked} onChange={() => setChecked(!checked)} />
        </div>
      );
    })}
  </div>
);

const StorageSection: React.FC = () => (
  <div className="space-y-4">
    <div className="p-4 rounded-xl bg-muted/30 border border-border">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-foreground">Armazenamento total usado</span>
        <span className="text-sm font-semibold text-primary">1.24 GB</span>
      </div>
      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
        <div className="h-full bg-primary rounded-full" style={{ width: '62%' }} />
      </div>
      <p className="text-xs text-muted-foreground mt-1">62% de 2 GB</p>
    </div>
    {[
      { label: 'Fotos e vídeos', size: '780 MB', color: 'bg-blue-500' },
      { label: 'Documentos', size: '320 MB', color: 'bg-purple-500' },
      { label: 'Áudios', size: '140 MB', color: 'bg-orange-500' },
    ].map(({ label, size, color }) => (
      <div key={label} className="flex items-center gap-3 p-3 rounded-xl hover:bg-accent/40 transition-colors">
        <div className={`w-3 h-3 rounded-full ${color}`} />
        <span className="text-sm text-foreground flex-1">{label}</span>
        <span className="text-sm text-muted-foreground">{size}</span>
        <ChevronRight size={15} className="text-muted-foreground" />
      </div>
    ))}
    <button className="w-full py-3 rounded-xl border border-destructive text-destructive text-sm font-medium hover:bg-destructive/10 transition-colors">
      Limpar armazenamento
    </button>
  </div>
);

const HelpSection: React.FC = () => (
  <div className="space-y-2">
    {[
      'Centro de ajuda',
      'Nos contate',
      'Termos e políticas de privacidade',
      'Reportar um problema',
      'Novidades da versão',
    ].map(item => (
      <button key={item} className="flex items-center justify-between w-full p-4 rounded-xl hover:bg-accent/40 transition-colors text-left">
        <span className="text-sm text-foreground">{item}</span>
        <ChevronRight size={15} className="text-muted-foreground" />
      </button>
    ))}
    <div className="p-4 text-center">
      <p className="text-xs text-muted-foreground">ChatBlue Web v1.0.0</p>
      <p className="text-xs text-muted-foreground">Desenvolvido com ❤️</p>
    </div>
  </div>
);

const SECTION_CONTENT: Record<SettingsSection, React.FC> = {
  profile: ProfileSection,
  account: () => (
    <div className="space-y-2">
      {['Segurança', 'Verificação em duas etapas', 'Mudar número', 'Excluir conta'].map(item => (
        <button key={item} className="flex items-center justify-between w-full p-4 rounded-xl hover:bg-accent/40 transition-colors text-left">
          <span className={`text-sm ${item === 'Excluir conta' ? 'text-destructive' : 'text-foreground'}`}>{item}</span>
          <ChevronRight size={15} className="text-muted-foreground" />
        </button>
      ))}
    </div>
  ),
  appearance: AppearanceSection,
  notifications: NotificationsSection,
  privacy: PrivacySection,
  chats: () => (
    <div className="space-y-2">
      {[
        { label: 'Tema do chat', value: 'Padrão' },
        { label: 'Plano de fundo', value: 'Padrão' },
        { label: 'Idioma', value: 'Português (BR)' },
        { label: 'Fazer backup do histórico', value: '' },
        { label: 'Exportar histórico', value: '' },
      ].map(({ label, value }) => (
        <button key={label} className="flex items-center justify-between w-full p-4 rounded-xl hover:bg-accent/40 transition-colors text-left">
          <span className="text-sm text-foreground">{label}</span>
          <div className="flex items-center gap-2">
            {value && <span className="text-sm text-muted-foreground">{value}</span>}
            <ChevronRight size={15} className="text-muted-foreground" />
          </div>
        </button>
      ))}
    </div>
  ),
  shortcuts: () => (
    <div className="space-y-1">
      {[
        { keys: ['Ctrl', 'N'], desc: 'Nova conversa' },
        { keys: ['Ctrl', 'F'], desc: 'Pesquisar mensagens' },
        { keys: ['Ctrl', ','], desc: 'Configurações' },
        { keys: ['Enter'], desc: 'Enviar mensagem' },
        { keys: ['Shift', 'Enter'], desc: 'Nova linha' },
        { keys: ['Ctrl', 'Backspace'], desc: 'Apagar conversa' },
        { keys: ['Ctrl', 'E'], desc: 'Arquivar conversa' },
        { keys: ['Ctrl', 'M'], desc: 'Silenciar conversa' },
      ].map(({ keys, desc }) => (
        <div key={desc} className="flex items-center justify-between p-3 rounded-xl hover:bg-accent/40 transition-colors">
          <span className="text-sm text-foreground">{desc}</span>
          <div className="flex items-center gap-1">
            {keys.map(k => (
              <kbd key={k} className="px-2 py-0.5 text-xs bg-muted rounded border border-border font-mono">
                {k}
              </kbd>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
  storage: StorageSection,
  help: HelpSection,
};

const SettingsModal: React.FC<SettingsModalProps> = ({ open, onClose }) => {
  const [activeSection, setActiveSection] = useState<SettingsSection>('profile');
  const Content = SECTION_CONTENT[activeSection];

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 animate-fade-in">
      <div className="w-full max-w-3xl mx-4 bg-card rounded-2xl shadow-modal border border-border overflow-hidden animate-scale-in flex" style={{ height: '85vh' }}>
        {/* Sidebar */}
        <div className="w-56 border-r border-border flex flex-col shrink-0" style={{ background: 'hsl(var(--sidebar-header))' }}>
          <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
            <h2 className="font-semibold text-white text-sm">Configurações</h2>
            <button onClick={onClose} className="text-white/60 hover:text-white transition-colors">
              <X size={18} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto py-2">
            {SECTIONS.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setActiveSection(id)}
                className={`flex items-center gap-3 w-full px-4 py-3 text-sm transition-all duration-150 ${
                  activeSection === id
                    ? 'bg-white/20 text-white font-medium'
                    : 'text-white/65 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon size={17} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="px-6 py-4 border-b border-border shrink-0">
            <h3 className="font-semibold text-foreground">
              {SECTIONS.find(s => s.id === activeSection)?.label}
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-5">
            <Content />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
