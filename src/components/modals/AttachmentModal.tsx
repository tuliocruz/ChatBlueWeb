import React from 'react';
import {
  FileText, Image, Video, Mic2, User, BarChart2,
  MapPin, X,
} from 'lucide-react';

interface AttachmentModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (type: string) => void;
}

const ATTACHMENT_TYPES = [
  { id: 'document', icon: FileText, label: 'Documento', color: 'bg-blue-500/15 text-blue-500' },
  { id: 'image', icon: Image, label: 'Imagem', color: 'bg-purple-500/15 text-purple-500' },
  { id: 'video', icon: Video, label: 'Vídeo', color: 'bg-pink-500/15 text-pink-500' },
  { id: 'audio', icon: Mic2, label: 'Áudio', color: 'bg-orange-500/15 text-orange-500' },
  { id: 'contact', icon: User, label: 'Contato', color: 'bg-teal-500/15 text-teal-500' },
  { id: 'poll', icon: BarChart2, label: 'Enquete', color: 'bg-green-500/15 text-green-500' },
  { id: 'location', icon: MapPin, label: 'Localização', color: 'bg-red-500/15 text-red-500' },
];

const AttachmentModal: React.FC<AttachmentModalProps> = ({ open, onClose, onSelect }) => {
  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-50" onClick={onClose} />
      <div className="absolute bottom-20 left-12 z-50 animate-slide-up">
        <div className="bg-card rounded-2xl shadow-modal border border-border p-4 w-64">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-foreground">Anexar arquivo</h3>
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
              <X size={16} />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {ATTACHMENT_TYPES.map(({ id, icon: Icon, label, color }) => (
              <button
                key={id}
                onClick={() => { onSelect(id); onClose(); }}
                className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-accent/60 transition-all duration-150 group"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color} group-hover:scale-110 transition-transform duration-150`}>
                  <Icon size={22} />
                </div>
                <span className="text-xs text-muted-foreground">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default AttachmentModal;
