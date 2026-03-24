import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Send, ZoomIn } from 'lucide-react';

interface ImagePreviewModalProps {
  open: boolean;
  onClose: () => void;
  images?: string[];
  onSend?: (caption: string) => void;
}

const DEMO_IMAGES = [
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop',
];

const ImagePreviewModal: React.FC<ImagePreviewModalProps> = ({ open, onClose, images = DEMO_IMAGES, onSend }) => {
  const [current, setCurrent] = useState(0);
  const [caption, setCaption] = useState('');

  if (!open) return null;

  const handleSend = () => {
    onSend?.(caption);
    setCaption('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 animate-fade-in">
      <div className="relative w-full max-w-2xl mx-4 bg-card rounded-2xl overflow-hidden shadow-modal animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-border">
          <h2 className="text-sm font-semibold text-foreground">Enviar imagem</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors p-1">
            <X size={20} />
          </button>
        </div>

        {/* Image preview */}
        <div className="relative bg-black/40 flex items-center justify-center" style={{ minHeight: '320px' }}>
          <img
            src={images[current]}
            alt={`Preview ${current + 1}`}
            className="max-w-full max-h-[400px] object-contain"
          />

          {/* Navigation */}
          {images.length > 1 && (
            <>
              <button
                onClick={() => setCurrent(Math.max(0, current - 1))}
                disabled={current === 0}
                className="absolute left-3 w-9 h-9 rounded-full bg-black/40 flex items-center justify-center text-white hover:bg-black/60 transition-colors disabled:opacity-30"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setCurrent(Math.min(images.length - 1, current + 1))}
                disabled={current === images.length - 1}
                className="absolute right-3 w-9 h-9 rounded-full bg-black/40 flex items-center justify-center text-white hover:bg-black/60 transition-colors disabled:opacity-30"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          {/* Zoom icon */}
          <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white hover:bg-black/60 transition-colors">
            <ZoomIn size={15} />
          </button>

          {/* Counter */}
          {images.length > 1 && (
            <div className="absolute top-3 left-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
              {current + 1}/{images.length}
            </div>
          )}
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-2 px-4 py-3 bg-muted/30 border-b border-border overflow-x-auto">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-14 h-14 rounded-lg overflow-hidden shrink-0 transition-all ${
                  i === current ? 'ring-2 ring-primary' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Caption + Send */}
        <div className="p-4 flex items-end gap-3">
          <input
            type="text"
            value={caption}
            onChange={e => setCaption(e.target.value)}
            placeholder="Adicionar uma legenda..."
            className="flex-1 px-4 py-2.5 rounded-full border border-border text-sm outline-none focus:ring-1 focus:ring-primary/50"
            style={{ background: 'hsl(var(--input-bg))', color: 'hsl(var(--foreground))' }}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
          />
          <button
            onClick={handleSend}
            className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-light transition-colors shrink-0 shadow-sm"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImagePreviewModal;
