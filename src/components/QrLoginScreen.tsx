import React, { useState, useEffect } from 'react';
import { RefreshCw, Smartphone, ChevronRight } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import ThemeToggle from './ThemeToggle';

const QR_CELLS = 25;

const generateQRPattern = (): boolean[][] => {
  const grid: boolean[][] = Array.from({ length: QR_CELLS }, () =>
    Array.from({ length: QR_CELLS }, () => Math.random() > 0.48)
  );
  // Corner markers
  const markers = [
    [0, 0], [0, QR_CELLS - 7], [QR_CELLS - 7, 0],
  ];
  markers.forEach(([r, c]) => {
    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 7; j++) {
        const isBorder = i === 0 || i === 6 || j === 0 || j === 6;
        const isInner = i >= 2 && i <= 4 && j >= 2 && j <= 4;
        grid[r + i][c + j] = isBorder || isInner;
      }
    }
  });
  return grid;
};

const QrLoginScreen: React.FC = () => {
  const { login } = useApp();
  const [qrPattern, setQrPattern] = useState<boolean[][]>(generateQRPattern());
  const [loading, setLoading] = useState(false);
  const [keepConnected, setKeepConnected] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timer);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setQrPattern(generateQRPattern());
      setTimeLeft(60);
      setLoading(false);
    }, 800);
  };

  const steps = [
    { num: 1, text: 'Abra o aplicativo no seu celular' },
    { num: 2, text: 'Toque em Menu ou Configurações' },
    { num: 3, text: 'Selecione "Dispositivos conectados"' },
    { num: 4, text: 'Aponte a câmera para este QR Code' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sidebar-header-bg shadow-sm px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <Smartphone size={18} className="text-white" />
          </div>
          <span className="font-semibold text-lg text-white tracking-wide">ChatBlue Web</span>
        </div>
        <ThemeToggle className="text-white" />
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          <div className="bg-card rounded-2xl shadow-modal border border-border overflow-hidden animate-fade-in">
            <div className="flex flex-col md:flex-row">
              {/* QR Section */}
              <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-12 border-b md:border-b-0 md:border-r border-border">
                <h1 className="text-2xl font-light text-foreground mb-2 text-center">
                  Use o <span className="font-semibold text-primary">ChatBlue</span> no seu computador
                </h1>
                <p className="text-muted-foreground text-sm text-center mb-8">
                  Escaneie o QR Code para conectar seu dispositivo
                </p>

                {/* QR Code Container */}
                <div className="relative">
                  <div
                    className="w-56 h-56 p-3 rounded-xl border-2 bg-white relative overflow-hidden"
                    style={{ borderColor: 'hsl(var(--qr-border))' }}
                  >
                    {loading || timeLeft === 0 ? (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                        {loading ? (
                          <RefreshCw size={32} className="text-primary animate-spin" />
                        ) : (
                          <>
                            <RefreshCw size={28} className="text-muted-foreground" />
                            <span className="text-xs text-muted-foreground text-center">
                              QR Code expirado
                            </span>
                            <button
                              onClick={handleRefresh}
                              className="text-xs text-primary font-medium hover:underline"
                            >
                              Atualizar
                            </button>
                          </>
                        )}
                      </div>
                    ) : (
                      <>
                        {/* QR Grid */}
                        <div
                          className="w-full h-full grid"
                          style={{
                            gridTemplateColumns: `repeat(${QR_CELLS}, 1fr)`,
                            gridTemplateRows: `repeat(${QR_CELLS}, 1fr)`,
                            gap: '1px',
                          }}
                        >
                          {qrPattern.map((row, i) =>
                            row.map((cell, j) => (
                              <div
                                key={`${i}-${j}`}
                                className={`rounded-sm ${cell ? 'bg-foreground' : 'bg-transparent'}`}
                                style={{ aspectRatio: '1' }}
                              />
                            ))
                          )}
                        </div>
                        {/* Scan line animation */}
                        <div
                          className="absolute left-3 right-3 h-0.5 bg-primary/60 animate-qr-scan"
                          style={{ top: '12px' }}
                        />
                      </>
                    )}
                  </div>

                  {/* Corner decorations */}
                  {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos, i) => (
                    <div
                      key={i}
                      className={`absolute ${pos} w-5 h-5 border-primary`}
                      style={{
                        borderWidth: '3px',
                        borderTopWidth: pos.includes('bottom') ? '0' : '3px',
                        borderBottomWidth: pos.includes('top') ? '0' : '3px',
                        borderLeftWidth: pos.includes('right') ? '0' : '3px',
                        borderRightWidth: pos.includes('left') ? '0' : '3px',
                        borderRadius: pos.includes('top-0 left') ? '4px 0 0 0' : pos.includes('top-0 right') ? '0 4px 0 0' : pos.includes('bottom-0 left') ? '0 0 0 4px' : '0 0 4px 0',
                      }}
                    />
                  ))}
                </div>

                {/* Timer */}
                {timeLeft > 0 && !loading && (
                  <div className="mt-4 flex items-center gap-2">
                    <div className="w-full h-1 bg-muted rounded-full overflow-hidden" style={{ width: '200px' }}>
                      <div
                        className="h-full bg-primary transition-all duration-1000"
                        style={{ width: `${(timeLeft / 60) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{timeLeft}s</span>
                  </div>
                )}

                <button
                  onClick={handleRefresh}
                  disabled={loading}
                  className="mt-4 flex items-center gap-1.5 text-sm text-primary hover:text-primary-light transition-colors disabled:opacity-50"
                >
                  <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                  Atualizar QR Code
                </button>

                {/* Keep connected */}
                <label className="mt-5 flex items-center gap-2 cursor-pointer select-none">
                  <div
                    onClick={() => setKeepConnected(!keepConnected)}
                    className={`w-9 h-5 rounded-full transition-colors duration-200 relative ${keepConnected ? 'bg-primary' : 'bg-muted'}`}
                  >
                    <div
                      className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${keepConnected ? 'left-4' : 'left-0.5'}`}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground">Manter conectado</span>
                </label>
              </div>

              {/* Instructions */}
              <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Smartphone size={20} className="text-primary" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-foreground">Conecte seu dispositivo</h2>
                    <p className="text-xs text-muted-foreground">Siga os passos abaixo</p>
                  </div>
                </div>

                <ol className="space-y-5">
                  {steps.map(({ num, text }) => (
                    <li key={num} className="flex items-start gap-4">
                      <div className="w-7 h-7 rounded-full bg-primary text-white text-sm font-semibold flex items-center justify-center shrink-0 mt-0.5">
                        {num}
                      </div>
                      <p className="text-sm text-muted-foreground leading-snug">{text}</p>
                    </li>
                  ))}
                </ol>

                <div className="mt-10 p-4 rounded-xl bg-accent/60 border border-accent">
                  <p className="text-xs text-accent-foreground">
                    💡 <strong>Dica:</strong> Certifique-se que o celular e o computador estão na mesma rede Wi-Fi para melhor desempenho.
                  </p>
                </div>

                <button
                  onClick={login}
                  className="mt-6 flex items-center justify-between w-full p-3 rounded-xl border border-border hover:bg-accent/40 transition-colors group"
                >
                  <span className="text-sm text-muted-foreground">Entrar com número de telefone</span>
                  <ChevronRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                </button>

                {/* Quick demo login */}
                <button
                  onClick={login}
                  className="mt-3 w-full py-3 px-4 bg-primary hover:bg-primary-light text-white rounded-xl font-medium text-sm transition-all duration-200 hover:shadow-lg"
                >
                  Entrar (Demo)
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-muted-foreground mt-6">
            ChatBlue Web © 2024 — Interface inspirada em messengers modernos
          </p>
        </div>
      </main>
    </div>
  );
};

export default QrLoginScreen;
