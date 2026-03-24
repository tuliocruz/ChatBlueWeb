import React from 'react';
import { MessageCircle, Users, Lock } from 'lucide-react';

const EmptyState: React.FC = () => (
  <div
    className="flex flex-col items-center justify-center w-full h-full gap-6 p-12"
    style={{ background: 'hsl(var(--chat-bg))' }}
  >
    <div className="relative">
      <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center">
        <MessageCircle size={52} className="text-primary/40" />
      </div>
      <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
        <Users size={18} className="text-primary/50" />
      </div>
    </div>

    <div className="text-center max-w-sm">
      <h2 className="text-2xl font-light text-foreground mb-3">
        Bem-vindo ao <span className="font-semibold text-primary">ChatBlue Web</span>
      </h2>
      <p className="text-sm text-muted-foreground leading-relaxed">
        Selecione uma conversa na lista à esquerda para começar a trocar mensagens, 
        ou inicie uma nova conversa clicando no ícone de edição.
      </p>
    </div>

    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-4 p-3 bg-card/60 rounded-xl border border-border/50">
      <Lock size={13} className="text-primary/60 shrink-0" />
      <span>Suas mensagens estão protegidas com criptografia de ponta a ponta</span>
    </div>
  </div>
);

export default EmptyState;
