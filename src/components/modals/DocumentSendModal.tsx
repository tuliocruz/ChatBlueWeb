import React, { useState } from 'react';
import { X, FileText, Download, Send } from 'lucide-react';

interface DocumentSendModalProps {
  open: boolean;
  onClose: () => void;
  onSend?: (caption: string) => void;
}

const DEMO_DOCS = [
  { name: 'relatorio_q3_2024.pdf', size: '2.4 MB', type: 'PDF', color: 'text-red-500 bg-red-500/10' },
  { name: 'apresentacao_projeto.pptx', size: '5.8 MB', type: 'PPTX', color: 'text-orange-500 bg-orange-500/10' },
  { name: 'planilha_orcamento.xlsx', size: '1.2 MB', type: 'XLSX', color: 'text-green-600 bg-green-500/10' },
];

const DocumentSendModal: React.FC<DocumentSendModalProps> = ({ open, onClose, onSend }) => {
  const [caption, setCaption] = useState('');
  const [selectedDoc, setSelectedDoc] = useState(DEMO_DOCS[0]);

  if (!open) return null;

  const handleSend = () => {
    onSend?.(caption);
    setCaption('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 animate-fade-in">
      <div className="w-full max-w-md mx-4 bg-card rounded-2xl shadow-modal border border-border overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-semibold text-foreground">Enviar documento</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Document preview */}
        <div className="p-6">
          <div className="bg-muted/40 rounded-2xl p-5 flex items-center gap-4 border border-border mb-4">
            <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-lg font-bold ${selectedDoc.color}`}>
              <FileText size={28} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground truncate">{selectedDoc.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded ${selectedDoc.color}`}>
                  {selectedDoc.type}
                </span>
                <span className="text-xs text-muted-foreground">{selectedDoc.size}</span>
              </div>
            </div>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Download size={18} />
            </button>
          </div>

          {/* Other docs */}
          <div className="space-y-2 mb-4">
            <p className="text-xs text-muted-foreground font-medium mb-2">Outros documentos recentes</p>
            {DEMO_DOCS.filter(d => d.name !== selectedDoc.name).map(doc => (
              <button
                key={doc.name}
                onClick={() => setSelectedDoc(doc)}
                className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-accent/60 transition-colors text-left"
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${doc.color}`}>
                  <FileText size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-foreground truncate">{doc.name}</p>
                  <p className="text-xs text-muted-foreground">{doc.size} · {doc.type}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Caption + Send */}
        <div className="px-5 pb-5 flex gap-3">
          <input
            type="text"
            value={caption}
            onChange={e => setCaption(e.target.value)}
            placeholder="Adicionar legenda opcional..."
            className="flex-1 px-4 py-2.5 rounded-full border border-border text-sm outline-none focus:ring-1 focus:ring-primary/50"
            style={{ background: 'hsl(var(--input-bg))', color: 'hsl(var(--foreground))' }}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
          />
          <button
            onClick={handleSend}
            className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-light transition-colors shrink-0"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DocumentSendModal;
